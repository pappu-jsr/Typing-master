let setofword = [
  "The quick brown fox jumps over the lazy dog.",
  "The sun sets quietly behind the tall mountains.",
  "A bright red balloon floated across the clear sky.",
  "She sells seashells by the seashore every morning.",
  "The cat chased the mouse under the wooden table.",
  "A calm river flows gently through the silent valley.",
  "The little boy kicked the ball into the green field.",
  "A group of birds flew swiftly over the blue ocean.",
  "Technology is evolving rapidly, and those who adapt to change are the ones who thrive in the modern digital world.",
  "Typing tests are a great way to measure not only your speed but also how well you can focus under time pressure.",
  "Reading books regularly improves vocabulary, enhances imagination, and strengthens critical thinking abilities in daily life.",
  "Communication skills are essential in every profession, because they help to build trust and understanding among people.",
  "Practice does not make perfect, but it certainly makes progress, and progress leads you toward your goals step by step.",
  "Success comes to those who are prepared when opportunity finally arrives, making preparation the key to achievement.",
  "Learning new skills requires patience, consistency, and hard work, but the results are always worth the effort invested.",
  "Creativity is intelligence having fun, and it allows people to see ordinary things from extraordinary perspectives.",
  "Discipline is the bridge between goals and accomplishments, connecting hard work to the rewards that follow.",
  "Failure is simply the opportunity to begin again, this time more intelligently and with greater determination."
];

let msg = document.getElementById("msg");
let typedword = document.getElementById("mywords");
let button = document.getElementById("btn");
let startingtime, endingtime;

const Play = () => {
    let randomNumber = Math.floor(Math.random() * setofword.length);
    msg.innerText = setofword[randomNumber];   
    let date = new Date();
    startingtime = date.getTime();
    button.innerText="Done"  
}

const wordcounter=(str) => {
     let response=str.split(" ").length;
     return response
}
const compare=(str1,str2)=>{
    let word1=str1.split(" ")
    let word2=str2.split(" ")
    let cnt=0;
    word1.forEach( (item,index) => {
        if(item == word2[index]){
            cnt++
        }
    });
    let totalerror=(word1.length -cnt)
    return(" "+cnt+" word are correct out of "+word1.length+" words and toatl error are "+totalerror+"")
}

const end=() => {
    let date=new Date()
    endingtime=date.getTime()
    let totaltime=((endingtime-startingtime)/1000)
    let totalstring=typedword.value
    let wordcount=wordcounter(totalstring)
    let speed=Math.floor(((wordcount/totaltime) * 60))
    finalmsg="Your typing speed is "+speed+" words per minute"
    finalmsg+=compare(msg.innerText,totalstring)
    msg.innerText=finalmsg
}

button.addEventListener('click', function () {
    if (this.innerText === 'Start') {
        typedword.disabled = false;
        Play();  
    }
    else{
        typedword.disabled = true;
        btn.innerText="Start"
        end()
    }
});
