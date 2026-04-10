let time_offset = 0;
let score = 0;

//plus button
document.getElementById("plus").addEventListener("click", function () {
    if (time_offset < 12) {
        time_offset += 0.25;
        console.log(time_offset)
        document.getElementById("time_offset").textContent = String(
            Math.floor(time_offset)) + 'H' + String(60*(time_offset-Math.floor(time_offset)));
    }
    
})

//minus button
document.getElementById("minus").addEventListener("click", function () {
    if (time_offset > 0) {
        time_offset += 0.25;
        document.getElementById("time_offset").textContent = String(
            Math.floor(time_offset)) + 'H' + String(60*(time_offset-Math.floor(time_offset)));
    }
})

//slider

let slider = document.getElementById("slider");

slider.addEventListener("input", () => {
  time_offset = Number(slider.value);
  document.getElementById("time_offset").textContent = String(Math.floor(time_offset)) + 'H' + String(60*(time_offset-Math.floor(time_offset)));
});



async function send(channel, data='None') {
    try {
        const url = location.protocol === 'file:'
            ? `http://localhost:3002/${channel}`
            : '/' + channel;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        const text = await response.text();
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${text}`);
        }

        const result = JSON.parse(text);
        console.log('Server response:', result);
        return result;
        
    } catch (error) {
        console.error('Error:', error);
        alert(`Error: ${error.message}`);
    }
}


let answer = 0;

//submit/start button
document.getElementById("submit").addEventListener("click", async function() {
    const res = await send('start'); 

    if (document.getElementById("submit").textContent === 'Start') {
        document.getElementById("city1").textContent = res[0];
        document.getElementById("city2").textContent = res[2];

        answer = Math.abs(Number(res[1])-Number(res[3]));
        if (answer > 12) {
            answer = 24-answer
        }
        
        console.log('Answer: ', answer);

        document.getElementById("submit").textContent = 'Submit';

    } else {
        if (time_offset == answer) {
            score += 1;
            document.getElementById("score").textContent = 'Score: ' + String(score)
            document.getElementById("city1").textContent = 'Congratulations!';
        } else {
            console.log('answer: ', answer)
            document.getElementById("city1").textContent = 'You guessed ' + String(
            Math.floor(time_offset)) + 'H' + String(60*(time_offset-Math.floor(
                time_offset))) + ' but the answer was ' + String(
            Math.floor(answer)) + 'H' + String(60*(answer-Math.floor(answer)));
        }

        console.log(answer)
        console.log(time_offset)

        
        document.getElementById("city2").textContent = '';

        document.getElementById("submit").textContent = 'Start';
    }
    
})








