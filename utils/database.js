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
// 2. DATA MANAGEMENT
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
// 3. PRODUCT MANAGEMENT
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
    // 👇 FIX: Added '!purchase_details_customer_id_fkey' to specify we want the BUYER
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
// 5. RIDER MANAGEMENT (FIXED)
// ==========================================

export const getActiveOrders = async () => {
    // 👇 FIX: Added '!purchase_details_customer_id_fkey' here too
    // This tells Supabase: "Join using the customer_id column (The Buyer), NOT the rider_id column."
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

export const initDb = async () => {
    console.log("Supabase is ready.");
};