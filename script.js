//DOM ELEMENT
const balanceElement=document.getElementById('balance')
const incomeElement=document.getElementById('income-amount');
const expensesElement=document.getElementById('expenses-amount');
const transactionList=document.getElementById('transactionList');
const transactionForm=document.getElementById('transaction-form');
const descriptionInput=document.getElementById('description');
const amountInput=document.getElementById('amount');

//Transaction array
let transactions= JSON.parse(localStorage.getItem('transactions')) || [];

//initialize the app
function init(){
//clear transaction list
transactionList.innerHTML='';

//update UI with existing transaction
transactions.forEach(addTransactionToDOM);

//Update balances
updateValue();
}

//Add transacton to DOM
function addTransactionToDOM(transaction) {
//Determine sign and css class based on amount
const sign =transaction.amount< 0? '-' : '+';
const itemClass = transaction.amount < 0 ?'expense-item' : 'income-item';

//Create list item
const li =document.createElement('li');
li.className = itemClass;
li.innerHTML=`
${transaction.description}
<span>${sign}\u20A6${Math.abs(Number(transaction.amount)).toFixed(2)}<span>
<button class="delete-btn" data-id="${transaction.id}">x</button>
`;

const deleteBtn =li.querySelector('.delete-btn');
deleteBtn.addEventListener('click', () =>{
    removeTransaction(transaction.id);
});

//add to DOM
transactionList.appendChild(li);
}
// Update balance income, and expense values
function updateValue(){
    //calculate total income and expense
    const amounts=transactions.map(transaction => transaction.amount);
    const total =amounts.reduce((acc, item)=>(acc += item), 0).toFixed(2);
    const income = amounts
    .filter(item => item >0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
    const expense =(
        amounts
        .filter(item => item <0)
        .reduce((acc, item) => (acc += item), 0) * -1)
        .toFixed(2)

        //Update UI
        balanceElement.innerText= `\u20A6${total}`;
        incomeElement.innerText=`\u20A6${income}`;
        expensesElement.innerText=`\u20A6${expense}`;

}
//generate random id
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

//Add new transaction
function addTransaction(e) {
    e.preventDefault();

    if (descriptionInput.value.trim() ==='' || amountInput.value.trim()===''){
        alert('please add description and amount')
        return;
    }

    const transaction={
        id: generateID(),
        description: descriptionInput.value,
        amount: +amountInput.value
    };

    //add to array and update UI
    transactions.push(transaction);
    addTransactionToDOM(transaction);
    updateValue();
    updateLocalStorage();

    //clear input
    descriptionInput.value='';
    amountInput.value='';
    }
        //Remove transaction by ID
        function removeTransaction(id) {
            transactions = transactions.filter(transaction=>  transaction.id !== id);
            updateLocalStorage();
            init();
        }
        //update local storage
        function updateLocalStorage() {
            localStorage.setItem('transactions' ,JSON.stringify(transactions));
        }

        //Event listeners
        transactionForm.addEventListener('submit', addTransaction);

        transactionList.addEventListener('click',(e)=>{
            if (e.target.classList.contains('delete-btn')) {
                const id = parseInt(e.target.getAttribute('data-id'));
                removeTransaction(id)
            }
        });

        //initialize app
        init();

        if('serviceWorker' in navigator){
            navigator.serviceWorker.register('service-worker.js')
            .then(()=>console.log('serviceWorker Registered'));
        }
