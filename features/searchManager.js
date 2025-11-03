// searchManager.js - Function to search transactions based on a keyword
//Returns transactions that match the keyword in either category or amount
export function searchTransactions(transactions, searchKeyword) {
    const lowerCaseKeyword = searchKeyword.toLowerCase(); //toLowerCase to resolve case sensitivity issues
    const filteredTransactions = transactions.filter(transaction => {
        const categoryMatch = transaction.category.toLowerCase().includes(lowerCaseKeyword); 
        const amountMatch = transaction.amount.toString().includes(lowerCaseKeyword);
        return categoryMatch || amountMatch; //Returns if either category or amount matches
    });
    //If keyword not blank, filteredTransaction list returned. Otherwise transactions list return back
    if (searchKeyword.trim() !== "") {
        return filteredTransactions;
    } else {
        return transactions;
    }
}