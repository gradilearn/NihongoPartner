// ============================================================
// loader.js
// SSW CBT Dynamic Data Loader
// ============================================================

/*
===============================================================
CATATAN REFACTOR:
loadConfig() dan getActiveCategory() SEBELUMNYA didefinisikan
ganda di sini dan di config.js -- karena tanpa module system,
salah satu diam-diam menimpa yang lain tergantung urutan <script>.
Sekarang loader.js TIDAK lagi mendefinisikan ulang keduanya;
versi resmi (dengan validasi EXAM_CATEGORIES) ada di config.js,
yang kini dimuat di semua halaman yang butuh loader.js.
===============================================================
*/

/*
===============================================================
MENGAMBIL BANK SOAL
===============================================================
*/

async function loadQuestions(category) {


    try {


        const response =
            await fetch(
                `data/${category}/questions.json`
            );



        if(!response.ok){

            throw new Error(
                "Questions tidak ditemukan"
            );

        }



        const rawData =
            await response.json();



        return normalizeQuestions(rawData);



    } catch(error){


        console.error(
            "Load questions error:",
            error
        );


        return [];

    }


}









/*
===============================================================
NORMALIZE QUESTION FORMAT

Mengubah:

{
 options:{
   A:"xxx",
   B:"yyy",
   C:"zzz"
 },

 correct_answer:"B"

}


menjadi:


{
 options:[
   "xxx",
   "yyy",
   "zzz"
 ],

 answer:1

}

===============================================================
*/


function normalizeQuestions(data){


    let result=[];



    /*
    -----------------------------------------------------------
    Jika JSON berbentuk kategori:
    
    {
       "haccp":[
          {...}
       ],
       "sanitasi":[
          {...}
       ]
    }

    -----------------------------------------------------------
    */


    if(
        !Array.isArray(data)
    ){


        Object.keys(data)
        .forEach(category=>{


            data[category]
            .forEach(question=>{


                result.push(
                    convertQuestion(
                        question,
                        category
                    )
                );


            });


        });



    }



    /*
    -----------------------------------------------------------
    Jika JSON langsung array

    [
      {...}
    ]

    -----------------------------------------------------------
    */


    else{


        data.forEach(question=>{


            result.push(
                convertQuestion(
                    question,
                    question.category || ""
                )
            );


        });


    }



    return result;

}









/*
===============================================================
CONVERT SINGLE QUESTION
===============================================================
*/


function convertQuestion(
    question,
    category
){



    let options=[];


    let answerIndex=0;



    /*
    -----------------------------------------------------------
    FORMAT LAMA ANDA

    options:{
        A:"",
        B:"",
        C:""
    }

    -----------------------------------------------------------
    */


    if(
        !Array.isArray(
            question.options
        )
    ){



        const keys =
            Object.keys(
                question.options
            );



        options =
            keys.map(
                key =>
                question.options[key]
            );



        answerIndex =
            keys.indexOf(
                question.correct_answer
            );



    }



    /*
    -----------------------------------------------------------
    FORMAT ARRAY
    -----------------------------------------------------------
    */


    else{


        options =
            question.options;



        if(
            typeof question.answer === "number"
        ){

            answerIndex =
                question.answer;

        }


        else if(
            question.correct_answer
        ){


            answerIndex =
            question.correct_answer
            .charCodeAt(0)
            -
            65;


        }


    }






    /*
    -----------------------------------------------------------
    FIX: exam.js (perhitungan skor akhir) membaca field
    `correct_answer` (huruf, mis. "B") langsung dari objek soal.
    Sebelum fix ini, field tersebut TIDAK ikut disalin ke objek
    hasil normalisasi di bawah -- hanya `answer` (index angka)
    yang disimpan -- sehingga exam.js selalu membaca string kosong
    dan skor akhir selalu 0 untuk SEMUA bidang.

    correctAnswerLetter diturunkan dari answerIndex yang sudah
    benar dihitung di atas (baik dari format object A/B/C maupun
    format array), supaya konsisten apa pun format sumber datanya.
    -----------------------------------------------------------
    */

    let correctAnswerLetter = null;

    if(
        Number.isInteger(answerIndex)
        &&
        answerIndex >= 0
        &&
        answerIndex < options.length
    ){

        correctAnswerLetter =
            String.fromCharCode(65 + answerIndex);

    }



    return {


        id:
        question.id
        ||
        crypto.randomUUID(),



        category:
        category,



        question:
        question.question,



        options:
        options,



        answer:
        answerIndex,



        correct_answer:
        correctAnswerLetter,



        explanation:
        question.explanation
        ||
        "",



        img:
        question.img
        ||
        null

    };


}










/*
===============================================================
SHUFFLE
===============================================================
*/


function shuffleArray(array){


    const arr =
        [...array];



    for(
        let i=arr.length-1;
        i>0;
        i--
    ){


        const j =
        Math.floor(
            Math.random()
            *
            (i+1)
        );



        [
            arr[i],
            arr[j]
        ]
        =
        [
            arr[j],
            arr[i]
        ];


    }


    return arr;

}


/*
===============================================================
LOCAL STORAGE CATEGORY
===============================================================
getActiveCategory() dipindah sepenuhnya ke config.js (lihat
catatan refactor di atas file ini).
===============================================================
*/