import { supabase } from '../lib/supabase';

// ==========================================
// 1. AUTHENTICATION FUNCTIONS
// ==========================================

export const signUpUser = async (email, password, name, phone, role) => {
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                name: name,
                phone: phone,
                role: role, 
            },
        },
    });

    if (error) throw error;

    if (data) {
        const { error: insertError } = await supabase
            .from('customer')
            .insert([
                { 
                    name: name,
                    email: email,
                    phone: phone,
                    password: password, 
                    role: role
                }
            ]);

        if (insertError) {
            console.error("Error inserting into customer table:", insertError);
            throw insertError; 
        }
    }
    return data;
};

export const verifyEmailOtp = async (email, token) => {
    const { data, error } = await supabase.auth.verifyOtp({
        email: email,
        token: token,
        type: 'signup',
    });
    if (error) throw error;
    return data;
};

export const resendOtp = async (email) => {
    const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
    });
    if (error) throw error;
};

export const checkCredentials = async (email, password) => {
    const { data, error } = await supabase
        .from('customer')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

    if (error) return null;
    return data;
};

// ==========================================
// 2. DATA MANAGEMENT (ADMIN & APP DATA)
// ==========================================

export const getCustomers = async () => {
    const { data, error } = await supabase.from('customer').select('*');
    if (error) return [];
    return data;
};

export const removeCustomer = async (id) => {
    const { error } = await supabase.from('customer').delete().eq('id', id);
    if (error) throw error;
};

export const updateCustomer = async (id, name, email, password, role) => {
    const { error } = await supabase.from('customer').update({ name, email, password, role }).eq('id', id);
    if (error) throw error;
};

// ==========================================
// 3. PRODUCT MANAGEMENT (Global)
// ==========================================

export const getProducts = async () => {
    const { data, error } = await supabase.from('product').select('*').order('id', { ascending: true });
    if (error) return [];
    return data;
};

export const deleteProduct = async (id) => {
    const { error } = await supabase.from('product').delete().eq('id', id);
    if (error) throw error;
};

export const getTotalProducts = async () => {
    const { count, error } = await supabase.from('product').select('*', { count: 'exact', head: true });
    if (error) return 0;
    return count;
};

export const getTotalOrders = async () => {
    const { count, error } = await supabase.from('purchase_details').select('*', { count: 'exact', head: true });
    if (error) return 0;
    return count;
};

// ==========================================
// 4. ORDER MANAGEMENT (ADMIN)
// ==========================================

export const getOrders = async () => {
    const { data, error } = await supabase
        .from('purchase_details')
        .select(`
            id,
            created_at,
            quantity,
            customer:purchase_details_customer_id_fkey ( name ),
            product ( product_name )
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error getting orders:", error);
        return [];
    }
    return data;
};

// ==========================================
// 5. RIDER MANAGEMENT
// ==========================================

export const getActiveOrders = async () => {
    const { data, error } = await supabase
        .from('purchase_details')
        .select(`
            id,
            status,
            customer:purchase_details_customer_id_fkey ( name, address ), 
            product ( product_name )
        `)
        .neq('status', 'Delivered') 
        .order('id', { ascending: false });

    if (error) {
        console.error("Error fetching active orders:", error);
        return [];
    }
    return data;
};

export const updateOrderStatus = async (orderId, newStatus, riderId = null) => {
    const updateData = { status: newStatus };
    if (riderId) updateData.rider_id = riderId;

    const { error } = await supabase
        .from('purchase_details')
        .update(updateData)
        .eq('id', orderId);

    if (error) throw error;
};

// ==========================================
// 6. SELLER DASHBOARD ANALYTICS
// ==========================================

// Get all products belonging to a specific seller
export const getSellerListings = async (sellerId) => {
    const { data, error } = await supabase
        .from('product')
        .select('*')
        .eq('seller_id', sellerId)
        .order('id', { ascending: false });

    if (error) {
        console.error("Error fetching seller listings:", error);
        return [];
    }
    return data;
};

// Add a new product linked to the seller
export const addSellerProduct = async (name, price, description, sellerId, stock, image, category) => {
    const { data, error } = await supabase
        .from('product')
        .insert([{ 
            product_name: name, 
            unit_price: parseFloat(price), 
            description: description,
            seller_id: sellerId,
            stock: parseInt(stock),        
            image_url: image,              
            category: category
        }]);

    if (error) throw error;
    return data;
};

// Get Seller Analytics (Revenue, Fulfillment, etc.)
export const getSellerStats = async (sellerId) => {
    try {
        const { data: orders, error } = await supabase
            .from('purchase_details')
            .select(`
                id,
                status,
                quantity,
                product ( unit_price, seller_id, product_name )
            `)
            .not('product', 'is', null); 

        if (error) throw error;

        // Filter orders that belong to THIS seller
        const myOrders = orders.filter(o => o.product?.seller_id === sellerId);

        // A. Revenue
        const totalRevenue = myOrders.reduce((sum, order) => {
            return sum + (order.quantity * (order.product?.unit_price || 0));
        }, 0);

        // B. Fulfillment Rate
        const totalCount = myOrders.length;
        const deliveredCount = myOrders.filter(o => o.status === 'Delivered').length;
        const fulfillmentRate = totalCount === 0 ? 0 : Math.round((deliveredCount / totalCount) * 100);

        // C. Incoming Orders
        const incomingCount = myOrders.filter(o => o.status === 'Pending').length;

        // D. Top Selling Products
        const productSales = {};
        myOrders.forEach(order => {
            const pName = order.product?.product_name || "Unknown";
            const earning = order.quantity * (order.product?.unit_price || 0);
            
            if (!productSales[pName]) productSales[pName] = { sold: 0, earnings: 0 };
            productSales[pName].sold += order.quantity;
            productSales[pName].earnings += earning;
        });

        const topProducts = Object.keys(productSales).map(key => ({
            name: key,
            sold: productSales[key].sold,
            earnings: productSales[key].earnings
        })).sort((a, b) => b.earnings - a.earnings).slice(0, 3);

        return {
            revenue: totalRevenue,
            fulfillmentRate,
            incomingOrders: incomingCount,
            topProducts
        };

    } catch (err) {
        console.error("Error fetching seller stats:", err);
        return { revenue: 0, fulfillmentRate: 0, incomingOrders: 0, topProducts: [] };
    }
};

// Get the actual list of pending orders for a seller
export const getSellerIncomingOrders = async (sellerId) => {
    try {
        const { data, error } = await supabase
            .from('purchase_details')
            .select(`
                id,
                created_at,
                quantity,
                status,
                customer:purchase_details_customer_id_fkey ( name, address, phone ),
                product!inner ( product_name, unit_price, seller_id ) 
            `)
            .eq('product.seller_id', sellerId) // Filter by Seller
            .eq('status', 'Pending')           // Only show Pending orders
            .order('created_at', { ascending: true }); // Oldest first

        if (error) throw error;
        return data;
    } catch (err) {
        console.error("Error fetching incoming orders:", err);
        return [];
    }
};

// Update an existing product
export const updateSellerProduct = async (id, updates) => {
    const { data, error } = await supabase
        .from('product')
        .update(updates)
        .eq('id', id);

    if (error) throw error;
    return data;
};

export const initDb = async () => {
    console.log("Supabase is ready.");
};