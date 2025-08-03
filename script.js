 function handleclick(element) {
            const resultInput = document.getElementById('result');
            const value = element.textContent;

            if (value === 'C') {
                resultInput.value = '';
            } else if (value === '=') {
                try {
                    resultInput.value = eval(resultInput.value); // WARNING: eval() is dangerous for production.
                } catch (e) {
                    resultInput.value = 'Error';
                }
            } else if (value === '+/-') {
                resultInput.value = (parseFloat(resultInput.value) * -1).toString();
            } else if (value === '%') {
                 resultInput.value = (parseFloat(resultInput.value) / 100).toString();
            }
            else {
                resultInput.value += value;
            }
        }