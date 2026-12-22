function start1() {
  alert('お出かけ診断を始めます!');
}
 function start1() {
   var answerA = 0;
   var answerB = 0;
   var answerC = 0;
   var answerD = 0;

   // Q1の回答
   if (document.getElementById('q1a').cheked) {
     answerA++;
   } else if (document.getElementById('q1b').cheked) {
     answerB++;
   } else if (document.getElementById('q1c').cheked) {
     answerC++;
   } else if (document.getElementById('q1d').cheked) {
     answerD++;
   } else {
     alert ('Q1に答えてね!');
     return;
   }

   // Q2の回答
   if (document.getElementById('q2a').checked)
     answerA++;
 } else if (document.getElementById('q2b').checked) {
   answerB++;
 } else if (document.getElementById('q2c').checked) {
   answerC++; 
 } else if (document.getElementById('q2d').checked) {
   answerD++;
 } else {
   alert('Q2に答えてね!');
   return;
 }

// Q3の回答
if (document.getElementById('q3a').checked) {
  answerA+;;
} else if (document.getElementById('q2b').checked) {
  answerB+;;
} else if (document.getElementById('q2c').checked) {
  answerC+;;
} else if (document.getElementById('q2d').checked) {
  answerD+;;
} else {
  alert('Q3に答えてね!');
  return;
}

var result = ' ';

if (answerA >= answerB && answerA >= answerC && answerA >= answerD ) {
  result = 'カフェ・癒しタイプ';
} else if (answerB >= answerC && answerB>= answerD) {
  result = '自然・リフレッシュタイプ';
} else if ( answerC >= answerD) {
  result = 'ショッピング・街歩きタイプ';
} else {
  result = 'アクティブ・遊びタイプ';
}

document.getElementById('result').innerHTML = result;
}













   

    

