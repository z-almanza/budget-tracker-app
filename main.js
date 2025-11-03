// main.js (updated)
//Importing the filter, sort, and search managers here
import { filterTransactionsByType } from './features/filterManager.js';
import { searchTransactions } from './features/searchManager.js';
import { sortTransactions } from './features/sortManager.js';

import { addTransaction } from './data/dataManager.js';
import { renderTransactions } from './ui/uiManager.js';

//Event listener to add transaction to transaction list
document.getElementById('transaction-form').addEventListener('submit', event => {
    event.preventDefault();

    const amountInput = document.getElementById('amount-input');
    const categoryInput = document.getElementById('category-input');
    const typeInput = document.querySelector('input[name="transaction-type"]:checked');

    const amount = parseFloat(amountInput.value.trim());
    const category = categoryInput.value.trim();
    const type = typeInput.value;

    if (amount && category && type) {
        addTransaction({ amount, category, type });
        renderTransactions();

        // Reset form fields
        amountInput.value = '';
        categoryInput.value = '';
        typeInput.checked = false;
        amountInput.focus();
    }
});

//Event listeners for search input, filter select, and sort select here
document.getElementById('search-input').addEventListener('input', renderTransactionsWithFilters);
document.getElementById('filter-select').addEventListener('change', renderTransactionsWithFilters);
document.getElementById('sort-select').addEventListener('change', renderTransactionsWithFilters);

//renderTransactionsWithFilters function here to show filtered transactions based on selected search, filter, and sort
function renderTransactionsWithFilters() {
    //Retreiving search, filter, and sort values
    let filter = document.getElementById('filter-select').value;
    let search = document.getElementById('search-input').value;
    let sort = document.getElementById('sort-select').value;

    //Using values to call functions to filter results
    let filteredTransactions = filterTransactionsByType(filter);
    filteredTransactions = searchTransactions(filteredTransactions, search);
    filteredTransactions = sortTransactions(filteredTransactions, sort);

    //Showing results
    renderTransactions(filteredTransactions);
}

renderTransactions(); // Initial render
