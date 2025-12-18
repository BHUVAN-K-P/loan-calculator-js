document.getElementById('loan-form').addEventListener('submit',function (e) {
  document.getElementById("results").style.display="none";
  document.getElementById("loading").style.display="block";
  setTimeout(calculate,2000);
  e.preventDefault();
});
function calculate(e){
  const amount= document.getElementById('loan_amount');
   const interest=document.getElementById('interest'); 
   const years=document.getElementById('years'); 
   const monthlyPayment= document.getElementById('monthly payment'); 
   const totalAmount=document.getElementById('total_amount'); 
   const totalInterest=document.getElementById('total_interest'); 
console.log(amount.value);
 const principal=parseFloat(amount.value);
 const calculatedInterest=parseFloat(interest.value)/100/12;
const calculatedpayment=parseFloat(years.value)*12;
const x=Math.pow(1+calculatedInterest,calculatedpayment)      
const monthly=(principal*x*calculatedInterest)/(x-1);

if(isFinite(monthly)){
  monthlyPayment.value=monthly.toFixed(2);
  totalAmount.value=(monthly*calculatedpayment).toFixed(2);
  totalInterest.value=(monthly*calculatedpayment-principal).toFixed(2);
  document.getElementById("results").style.display="block";
  document.getElementById("loading").style.display="none";
}
else{
  showAlert("please enter values");
}
e.preventDefault();
}
function showAlert(error){
  const errorDiv=document.createElement('div');
  errorDiv.className='alert alert-danger';
  errorDiv.appendChild(document.createTextNode(error))
  const card=document.querySelector('.card');
  const heading=document.querySelector('heading');
  card.insertBefore(errorDiv,heading)
  setTimeout(()=>{
    document.querySelector(".alert").remove();
  },3000);
}