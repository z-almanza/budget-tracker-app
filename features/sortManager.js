// sortManager.js - Handles sorting transactions by category or amount
//Function to sort transactions based on the selected option (Category or Amount)
export function sortTransactions(transactions, sortOption) {
    if (sortOption === 'category') { //Sorts transactions by category, alphabetical
        return transactions.sort((a, b) => a.category.localeCompare(b.category));
    } else if (sortOption === 'amount') { //Sorts transactions by amount, ascending
        return transactions.sort((a, b) => a.amount - b.amount);
    }
    else {
        return transactions;
    }
}