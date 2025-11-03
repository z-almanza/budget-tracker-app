// filterManager.js - Handles filtering transactions based on the selected type (Income or Expense)
import { getTransactions } from '../data/dataManager.js';

//Returning transactions filtered by type (Income or Expense)
export function filterTransactionsByType(type) { //Filter type checked, returns transaction list based on type
    if (type === 'income') {
        return getTransactions().filter(transaction => transaction.type === 'Income');
    }
    else if (type === 'expense') {
        return getTransactions().filter(transaction => transaction.type === 'Expense');
    }
    else {
        return getTransactions();
    }
}