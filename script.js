let opened = false;

function openLetter() {
  if (opened) return;
  opened = true;

  // Open envelope flap
  document.querySelector(".flap").style.transform = "rotateX(-180deg)";

  // Show letter after delay
  setTimeout(() => {
    const letter = document.getElementById("letter");
    letter.classList.add("show");

    // Typewriter effect for text
    const text = `Happy birthday Aditya 💕,
    Honestly, thanks for the endless giggles and smiles, my life has been much brighter and happier since i met you!
    I reallyyyy wish you get every good thing that comes your way &  you deserve all the happiness and luck in your life.
    AND ...i m excited for ur b'day more than i was for mine and i know that you don't celebrate and blah blah blah
     so the least you can say is...
     "thanks avantika ji".
     also, m worried that shirt will fit u or not , or u'll like it or not ..don't know what size does an 80kg wear ,lol.
    
     WARNING ⚠️ : do not even think about returning that shirt back to me 
     or complain or anythinggg .Try it on asap and let me know if it fits you or not.
     I love youuuuuuuu💕!!
     Happyyyyyyyyyy birthdayyyyyyyyyy baby.

Happy Birthday, Baby!
— Avantika💖`;

    const letterContent = document.getElementById("letterContent");
    let i = 0;

    function typeWriter() {
      if (i < text.length) {
        letterContent.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50); // speed of typing
      }
    }

    typeWriter();
  }, 1000);
}
