/**
 * LIANXIN System - Data Store
 * Manages all application data: companies, agents, customers, orders
 */

// ===========================
// Initial Data
// ===========================

let companies = [
    {
        id: 1,
        name: '联鑫集团',
        industry: '广告',
        banks: [
            {
                id: 1,
                bank: 'Maybank',
                accountNumber: '1234567890',
                accountName: 'Lianxin Group',
                accountType: 'Business'
            },
            {
                id: 2,
                bank: 'CIMB',
                accountNumber: '1111111111',
                accountName: 'Lianxin Group',
                accountType: 'Current'
            }
        ]
    },
    {
        id: 2,
        name: 'J&M MARKETING',
        industry: '广告',
        banks: [
            {
                id: 1,
                bank: 'CIMB',
                accountNumber: '0987654321',
                accountName: 'J&M MARKETING',
                accountType: 'Business'
            }
        ]
    }
];

let agents = [
    { id: 1, name: 'Jains', type: 'agent', commissionRate: 0.5, monthlyTarget: 100000 },
    { id: 2, name: 'Sean', type: 'agent', commissionRate: 0.3, monthlyTarget: 50000 },
    { id: 3, name: 'MC', type: 'agent', commissionRate: 0.5, monthlyTarget: 80000 },
    { id: 4, name: 'GM', type: 'master', commissionRate: 20, monthlyTarget: 100000 },
    { id: 5, name: 'David', type: 'master', commissionRate: 18, monthlyTarget: 120000 },
    { id: 6, name: 'Sarah', type: 'master', commissionRate: 22, monthlyTarget: 150000 }
];

let customers = [
    { id: 1, name: 'Gofies Sdn Bhd', industry: 'Retail', serviceRate: 4 },
    { id: 2, name: 'L & L Advisory', industry: 'Consulting', serviceRate: 4 },
    { id: 3, name: 'Tech Solutions', industry: 'Technology', serviceRate: 5 },
    { id: 4, name: 'Global Trading', industry: 'Import/Export', serviceRate: 3 },
    { id: 5, name: 'Prime Industries', industry: 'Manufacturing', serviceRate: 3 },
    { id: 6, name: 'Digital Media Co', industry: 'Media', serviceRate: 5 },
    { id: 7, name: 'Finance Plus', industry: 'Finance', serviceRate: 4 },
    { id: 8, name: 'Healthcare Group', industry: 'Healthcare', serviceRate: 4 },
    { id: 9, name: 'Education Hub', industry: 'Education', serviceRate: 3 },
    { id: 10, name: 'Real Estate Pro', industry: 'Real Estate', serviceRate: 5 },
    { id: 11, name: 'Logistics Express', industry: 'Logistics', serviceRate: 3 },
    { id: 12, name: 'Fashion Retail', industry: 'Fashion', serviceRate: 4 },
    { id: 13, name: 'Food & Beverage', industry: 'F&B', serviceRate: 4 },
    { id: 14, name: 'Energy Solutions', industry: 'Energy', serviceRate: 5 },
    { id: 15, name: 'Construction Ltd', industry: 'Construction', serviceRate: 3 },
    { id: 16, name: 'Automotive Hub', industry: 'Automotive', serviceRate: 4 },
    { id: 17, name: 'Telecom Services', industry: 'Telecom', serviceRate: 4 },
    { id: 18, name: 'Tourism Board', industry: 'Tourism', serviceRate: 5 },
    { id: 19, name: 'Agriculture Co', industry: 'Agriculture', serviceRate: 3 },
    { id: 20, name: 'Legal Associates', industry: 'Legal', serviceRate: 5 }
];

let orders = [];

// Counter for generating new IDs
let nextCompanyId = 3;
let nextAgentId = 7;
let nextCustomerId = 21;
let nextOrderId = 1000;

// ===========================
// LocalStorage Management
// ===========================

/**
 * Save all data to LocalStorage
 */
function saveToLocal() {
    const data = {
        companies,
        agents,
        customers,
        orders,
        nextCompanyId,
        nextAgentId,
        nextCustomerId,
        nextOrderId
    };
    localStorage.setItem('lianxin_final', JSON.stringify(data));
}

/**
 * Load all data from LocalStorage
 */
function loadFromLocal() {
    const raw = localStorage.getItem('lianxin_final');
    if (raw) {
        try {
            const data = JSON.parse(raw);
            companies = data.companies || companies;
            agents = data.agents || agents;
            customers = data.customers || customers;
            orders = data.orders || orders;
            nextCompanyId = data.nextCompanyId || 3;
            nextAgentId = data.nextAgentId || 7;
            nextCustomerId = data.nextCustomerId || 21;
            nextOrderId = data.nextOrderId || 1000;
        } catch (error) {
            console.error('Error loading data from LocalStorage:', error);
        }
    }
}

/**
 * Clear all data from LocalStorage
 */
function clearLocalStorage() {
    if (confirm('确定要清除所有数据吗？此操作无法撤销！')) {
        localStorage.removeItem('lianxin_final');
        location.reload();
    }
}

/**
 * Export data as JSON
 */
function exportDataJSON() {
    const data = {
        companies,
        agents,
        customers,
        orders,
        exportDate: new Date().toISOString(),
        exportVersion: '1.0.0'
    };
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lianxin_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Import data from JSON
 */
function importDataJSON(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        companies = data.companies || companies;
        agents = data.agents || agents;
        customers = data.customers || customers;
        orders = data.orders || orders;
        saveToLocal();
        return true;
    } catch (error) {
        console.error('Error importing JSON:', error);
        return false;
    }
}

// ===========================
// Company Operations
// ===========================

/**
 * Get all companies
 */
function getCompanies() {
    return companies;
}

/**
 * Get company by ID
 */
function getCompanyById(id) {
    return companies.find(c => c.id === id);
}

/**
 * Add new company
 */
function addCompany(company) {
    company.id = nextCompanyId++;
    companies.push(company);
    saveToLocal();
    return company;
}

/**
 * Update company
 */
function updateCompany(id, updates) {
    const company = companies.find(c => c.id === id);
    if (company) {
        Object.assign(company, updates);
        saveToLocal();
    }
    return company;
}

/**
 * Delete company
 */
function deleteCompany(id) {
    companies = companies.filter(c => c.id !== id);
    saveToLocal();
}

// ===========================
// Agent Operations
// ===========================

/**
 * Get all agents
 */
function getAgents() {
    return agents;
}

/**
 * Get agent by ID
 */
function getAgentById(id) {
    return agents.find(a => a.id === id);
}

/**
 * Get all regular agents
 */
function getRegularAgents() {
    return agents.filter(a => a.type === 'agent');
}

/**
 * Get all master agents
 */
function getMasterAgents() {
    return agents.filter(a => a.type === 'master');
}

/**
 * Add new agent
 */
function addAgent(agent) {
    agent.id = nextAgentId++;
    agents.push(agent);
    saveToLocal();
    return agent;
}

/**
 * Update agent
 */
function updateAgent(id, updates) {
    const agent = agents.find(a => a.id === id);
    if (agent) {
        Object.assign(agent, updates);
        saveToLocal();
    }
    return agent;
}

/**
 * Delete agent
 */
function deleteAgent(id) {
    agents = agents.filter(a => a.id !== id);
    saveToLocal();
}

// ===========================
// Customer Operations
// ===========================

/**
 * Get all customers
 */
function getCustomers() {
    return customers;
}

/**
 * Get customer by ID
 */
function getCustomerById(id) {
    return customers.find(c => c.id === id);
}

/**
 * Add new customer
 */
function addCustomer(customer) {
    customer.id = nextCustomerId++;
    customers.push(customer);
    saveToLocal();
    return customer;
}

/**
 * Update customer
 */
function updateCustomer(id, updates) {
    const customer = customers.find(c => c.id === id);
    if (customer) {
        Object.assign(customer, updates);
        saveToLocal();
    }
    return customer;
}

/**
 * Delete customer
 */
function deleteCustomer(id) {
    customers = customers.filter(c => c.id !== id);
    saveToLocal();
}

// ===========================
// Order Operations
// ===========================

/**
 * Get all orders
 */
function getOrders() {
    return orders;
}

/**
 * Get order by ID
 */
function getOrderById(id) {
    return orders.find(o => o.id === id);
}

/**
 * Add new order
 */
function addOrder(order) {
    order.id = nextOrderId++;
    orders.push(order);
    saveToLocal();
    return order;
}

/**
 * Update order
 */
function updateOrder(id, updates) {
    const order = orders.find(o => o.id === id);
    if (order) {
        Object.assign(order, updates);
        saveToLocal();
    }
    return order;
}

/**
 * Delete order
 */
function deleteOrder(id) {
    orders = orders.filter(o => o.id !== id);
    saveToLocal();
}

/**
 * Filter orders by date range
 */
function filterOrdersByDateRange(startDate, endDate) {
    return orders.filter(o => {
        const orderDate = o.date;
        if (startDate && orderDate < startDate) return false;
        if (endDate && orderDate > endDate) return false;
        return true;
    });
}

/**
 * Filter orders by company
 */
function filterOrdersByCompany(companyId) {
    return orders.filter(o => o.companyId === companyId);
}

/**
 * Filter orders by agent
 */
function filterOrdersByAgent(agentId) {
    return orders.filter(o => o.agentId === agentId || o.agent2Id === agentId);
}

/**
 * Filter orders by master agent
 */
function filterOrdersByMaster(masterId) {
    return orders.filter(o => o.masterId === masterId);
}

/**
 * Filter orders by status
 */
function filterOrdersByStatus(status) {
    return orders.filter(o => o.status === status);
}

// ===========================
// Statistics & Analytics
// ===========================

/**
 * Get total revenue
 */
function getTotalRevenue(orderList = orders) {
    return orderList.reduce((total, o) => total + o.amount, 0);
}

/**
 * Get total agent commissions
 */
function getTotalAgentCommission(orderList = orders) {
    return orderList.reduce((total, o) => total + o.agentCommission + (o.agent2Commission || 0), 0);
}

/**
 * Get total master commissions
 */
function getTotalMasterCommission(orderList = orders) {
    return orderList.reduce((total, o) => total + o.masterCommission, 0);
}

/**
 * Get total net profit
 */
function getTotalNetProfit(orderList = orders) {
    return orderList.reduce((total, o) => total + o.netProfit, 0);
}

/**
 * Get agent sales total
 */
function getAgentSalesTotal(agentId) {
    return orders
        .filter(o => o.agentId === agentId || o.agent2Id === agentId)
        .reduce((total, o) => total + o.amount, 0);
}

/**
 * Get agent commission total
 */
function getAgentCommissionTotal(agentId) {
    return orders
        .filter(o => o.agentId === agentId || o.agent2Id === agentId)
        .reduce((total, o) => {
            let comm = 0;
            if (o.agentId === agentId) comm += o.agentCommission;
            if (o.agent2Id === agentId) comm += o.agent2Commission;
            return total + comm;
        }, 0);
}

/**
 * Get master sales total
 */
function getMasterSalesTotal(masterId) {
    return orders
        .filter(o => o.masterId === masterId)
        .reduce((total, o) => total + o.amount, 0);
}

/**
 * Get master commission total
 */
function getMasterCommissionTotal(masterId) {
    return orders
        .filter(o => o.masterId === masterId)
        .reduce((total, o) => total + o.masterCommission, 0);
}

/**
 * Generate sample orders for demonstration
 */
function generateSampleOrders() {
    if (orders.length > 0) return;
    
    const masterIds = [4, 5, 6];
    
    for (let i = 0; i < 40; i++) {
        const date = new Date(2026, 5, Math.floor(Math.random() * 28) + 1);
        const dateStr = date.toISOString().split('T')[0];
        const companyId = Math.random() > 0.5 ? 1 : 2;
        const customerId = Math.floor(Math.random() * 20) + 1;
        const agentId = [1, 2, 3][Math.floor(Math.random() * 3)];
        const agent2Id = Math.random() > 0.7 ? [1, 2, 3][Math.floor(Math.random() * 3)] : null;
        const masterId = masterIds[Math.floor(Math.random() * 3)];
        const amount = Math.floor(Math.random() * 80000) + 20000;
        
        const customer = customers.find(c => c.id === customerId);
        const agent1 = agents.find(a => a.id === agentId);
        const agent2 = agent2Id ? agents.find(a => a.id === agent2Id) : null;
        const master = agents.find(a => a.id === masterId);
        
        // Calculate profit using utility function
        const calc = calculateOrder(
            amount,
            customer.serviceRate,
            agent1.commissionRate,
            agent2?.commissionRate || 0,
            0.6,
            800,
            master.commissionRate
        );
        
        orders.push({
            id: nextOrderId++,
            date: dateStr,
            companyId,
            companyName: companies.find(c => c.id === companyId)?.name || '-',
            customerId,
            customerName: customer.name,
            invoiceNo: 'INV' + dateStr.replace(/-/g, '') + String(i).padStart(3, '0'),
            amount,
            refundToCustomer: calc.refundToCustomer,
            agentId,
            agentCommissionValue: agent1.commissionRate,
            agentCommission: calc.agent1Comm,
            agent2Id,
            agent2CommissionValue: agent2?.commissionRate || 0,
            agent2Commission: calc.agent2Comm,
            cashCostRate: 0.6,
            cashCost: calc.cashCost,
            transport: 800,
            masterId,
            masterCommissionValue: master.commissionRate,
            masterCommission: calc.masterComm,
            grossProfit: calc.grossProfit,
            netProfit: calc.netProfit,
            status: Math.random() > 0.2 ? 'completed' : 'pending'
        });
    }
}
