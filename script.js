document.addEventListener('DOMContentLoaded', () => {
    const wpm = document.getElementById('wpm')
    const aquracy = document.getElementById('aquracy')
    const time = document.getElementById('time')
    const errors = document.getElementById('error')
    const reset = document.querySelector('.reset')
    const vissual = document.querySelector('.vissual-text')
    const startTest = document.querySelector('.start')
    const write = document.querySelector('.write')
    const btns = document.querySelectorAll('.dificulty-btn')






    const textSamples = [
        "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet at least once, making it perfect for typing practice.",
            "In the heart of the bustling city, where neon lights painted the night sky in vibrant hues, a young programmer worked tirelessly on her latest project.",
            "Technology has revolutionized the way we communicate, learn, and work. From smartphones to artificial intelligence, innovation continues to shape our future.",
            "The art of typing efficiently requires practice, patience, and persistence. Regular exercises can significantly improve your speed and accuracy over time.",
            "Mountain peaks covered in snow stretched endlessly across the horizon, creating a breathtaking landscape that inspired countless artists and poets.",
            "Coffee shops have become modern sanctuaries for writers, students, and professionals seeking a creative atmosphere away from traditional office spaces.",
            "The ocean waves crashed against the rocky shore, sending spray high into the air while seagulls circled overhead in the salty breeze.",
            "Learning new skills in the digital age requires adaptability and continuous growth. Online platforms offer unprecedented access to knowledge and expertise.",
            "Gardens bloom with colorful flowers in spring, transforming urban spaces into natural havens where people can escape the stress of daily life.",
            "Music has the power to transcend language barriers and connect people from different cultures, creating shared experiences through melody and rhythm."
        ];
        let counter = parseInt(time.innerHTML)
        let startTime = null;
        let testStarted = false;
        let error = 0;
        errors.innerHTML = '0'
        let currentError = 0;
        let isActive = false;




        // time button where user can change time limit
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                btns.forEach(b => b.classList.remove('active'))
                btn.classList.add('active')
                time.innerHTML = btn.dataset.time
                counter = parseInt(btn.dataset.time)
                isActive = true;
            })
        })
       

         
        function getRandomText(){
            return textSamples[Math.floor(Math.random() * textSamples.length)]
        }


        //choice the text rendomly
        function displayNewText(){
             const randomChoice = getRandomText()
             vissual.textContent =randomChoice
        }
        displayNewText()


        
       

        let intervalID = null
        

        // time update
        function updateTime(){
            if(counter > 0){
                counter--;
            time.innerHTML = counter
            }
            else{
                clearInterval(intervalID)
                write.disabled = true;
            }
        }

        // when start button click
         startTest.addEventListener('click', () => {
           displayNewText()
           write.value = '';
           write.disabled = false;
           startTime = null;
           testStarted = false;
           counter = parseInt(time.innerHTML)
           time.innerHTML = counter;
           clearInterval(intervalID);
           wpm.innerHTML = 0;
           aquracy.innerHTML = '';
           errors.innerHTML = '';
           currentError = 0;
           error = 0;

        })



        // write section where user can write and its other mecanism
        write.addEventListener('input', () => {
            const writeChars = write.value.split('')

            const vissualChars = vissual.textContent.split('')
            vissual.innerHTML='';
            currentError = 0;

            vissualChars.forEach((char, index) => {
             const span = document.createElement('span')

                span.textContent = char;

                if(index < writeChars.length){
                    if(writeChars[index] === char){
                        span.style.color = 'green'
                    }
                    else{
                        span.style.color = 'red'
                        currentError++
                    }
                }
                else{
                    span.style.color = 'black'
                }
                vissual.appendChild(span)
            })

            if(writeChars.length === vissualChars.length && writeChars.every((char, index) => char === vissualChars[index])){
                vissual.style.color = 'green'
            }
            else{
                vissual.style.color = 'red'

            }
            
            
            // start the test and decreasing the timeing
            if(!startTime){
                startTime = Date.now()
                testStarted = true;
                intervalID = setInterval(updateTime, 1000)

            }

            const currenTime = new Date()
            const eleseTime = (currenTime - startTime) /1000 / 60
            const wordperMinute = Math.floor((writeChars.length / 5) / eleseTime)

            console.log(wordperMinute)
            if(write.value.length > 0 && eleseTime > 0){
                wpm.innerHTML = `${wordperMinute}`
            }
            if(currentError > error){
                error = currentError;
                errors.innerHTML = error;
            }
            const correctChars = writeChars.filter((char, index) => char === vissualChars[index])

            if(writeChars.length > 0){
            const aquracyFix = Math.floor((correctChars.length / writeChars.length) * 100);

                aquracy.innerHTML = `${aquracyFix}%`
                console.log(aquracy)
            }
            else{
                aquracy.innerHTML ='0%'
            }
            
        })
       
       
// reset button
        reset.addEventListener('click', () => {
            displayNewText()
        })
    

})