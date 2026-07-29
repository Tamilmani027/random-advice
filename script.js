const base_api='https://api.adviceslip.com/advice';

const button=document.querySelector('button');
const advice=document.querySelector('.advice');

button.addEventListener('click',async () => {
	try {
	const res=await fetch(base_api);

	if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

	const data=await res.json();
	advice.innerHTML='';
	const p=document.createElement('p');
	p.innerText=data.slip.advice;
	advice.append(p);
	}

	catch (error){
		advice.innerHTML = '';

    const errorP = document.createElement('p');
    errorP.innerText = "Oops! Couldn't fetch advice. Please try again later.";
    errorP.style.color = "red"; 
    advice.append(errorP);

    console.error("Error fetching advice:", error);
	}


});