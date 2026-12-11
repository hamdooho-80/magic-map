/* AI voice: pre-recorded clips made with the open-source Kokoro voice model.
   Words and questions use the "heart" voice, praise uses the "bella" voice.
   aiVoice.play(text) plays the clip for that exact text and returns false when there is none. */
(()=>{
const M={"cat": "h001", "cat!": "h002", "dog": "h003", "dog!": "h004", "fish": "h005", "fish!": "h006", "bird": "h007", "bird!": "h008", "frog": "h009", "frog!": "h010", "pig": "h011", "pig!": "h012", "duck": "h013", "duck!": "h014", "bee": "h015", "bee!": "h016", "apple": "h017", "apple!": "h018", "banana": "h019", "banana!": "h020", "grapes": "h021", "grapes!": "h022", "cherry": "h023", "cherry!": "h024", "lemon": "h025", "lemon!": "h026", "carrot": "h027", "carrot!": "h028", "strawberry": "h029", "strawberry!": "h030", "watermelon": "h031", "watermelon!": "h032", "red": "h033", "red!": "h034", "blue": "h035", "blue!": "h036", "yellow": "h037", "yellow!": "h038", "green": "h039", "green!": "h040", "orange": "h041", "orange!": "h042", "purple": "h043", "purple!": "h044", "pink": "h045", "pink!": "h046", "brown": "h047", "brown!": "h048", "black": "h049", "black!": "h050", "white": "h051", "white!": "h052", "one": "h053", "one!": "h054", "two": "h055", "two!": "h056", "three": "h057", "three!": "h058", "four": "h059", "four!": "h060", "five": "h061", "five!": "h062", "six": "h063", "six!": "h064", "seven": "h065", "seven!": "h066", "eight": "h067", "eight!": "h068", "nine": "h069", "nine!": "h070", "ten": "h071", "ten!": "h072", "Let's go to Animal City!": "h073", "Let's go to Word Picnic!": "h074", "It is a secret!": "h075", "Coming soon!": "h076", "Hello, prince!": "h077", "Hello, princess!": "h078", "Hello! I am your magic helper. Apple, banana, cat!": "h079", "sky blue outfit": "h080", "purple outfit": "h081", "mint green outfit": "h082", "yellow outfit": "h083", "flower crown": "h084", "star crown": "h085", "big bow": "h086", "fairy wings": "h087", "rainbow cape": "h088", "baby cat": "h089", "baby bunny": "h090", "baby chick": "h091", "Great job!": "b001", "Good work!": "b002", "Nice try!": "b003", "Wow! What a beautiful picture!": "b004", "Hooray! You got a special reward!": "b005", "You got a sky blue outfit!": "b006", "You got a purple outfit!": "b007", "You got a mint green outfit!": "b008", "You got a yellow outfit!": "b009", "You got a flower crown!": "b010", "You got a star crown!": "b011", "You got a big bow!": "b012", "You got fairy wings!": "b013", "You got a rainbow cape!": "b014", "You got a baby cat!": "b015", "You got a baby bunny!": "b016", "You got a baby chick!": "b017", "You got a flower bed!": "b018", "You got a fountain!": "b019", "You got a merry-go-round!": "b020", "You got a hot air balloon!": "b021", "You got a star lamp!": "b022", "You got a heart tree!": "b023", "You got a mushroom house!": "b024", "You got a swing!": "b025"};
const base=(document.currentScript&&document.currentScript.src||'').replace(/ai\.js[^/]*$/,'');
let a=null;
window.aiVoice={
 has:t=>!!M[t],
 stop(){try{if(a){a.onerror=null;a.pause()}}catch(e){}},
 play(t,rate,fail){
  const f=M[t];if(!f)return false;
  this.stop();
  try{
   a=new Audio(base+f+'.mp3');a.preservesPitch=true;a.playbackRate=Math.min(1.6,Math.max(.6,rate||1));
   const me=a;let failed=false;const bad=()=>{if(failed||me!==a)return;failed=true;fail&&fail()};
   a.onerror=bad;const p=a.play();if(p&&p.catch)p.catch(e=>{if(!e||e.name!=='AbortError')bad()});
  }catch(e){fail&&fail()}
  return true;
 }
};
})();
