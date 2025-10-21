// task 1
// var colorPatterns = [
//     ["red","green","blue"],
//     ["orange","neon","purple"],
//     ["pink","black","white"]
// ]
// for(var h=0;h<colorPatterns.length;h++){
//   for(var m=0;m<colorPatterns[h].length;m++){
//     document.writeln(colorPatterns[h][m]+"</br>")
//   }
//   document.writeln("***************<br>")
// }


// task 2 
// var nums = [
//     [0,1,2,3,4,5,6,7,8,9],
//     [10,11,12,13,14,15,16,17,18,19,20]
// ]
// for(let q=0;q<nums.length;q++){
//     for(let g=0;g<nums[q].length;g++){
//        if((nums[q][g]%2) == 0){
//         document.writeln(nums[q][g])
//        }
//     }
// }

// task 3 
// var array = [
//     [1,2,3,4,5,6,7,8,9,0,6,5,4,14,4,3,2,1,5],
//     [4,14,4,3,2,1,5],
//     [4,14,4,3,2,1,54,14,4,3,2,1,5]
// ]
// for(var p=0;p<array.length;p++){
//     document.writeln(`${array[p].length}<br>`)
// }

// task 4 
// var record = [
//     ["sami","ali","imran"],
//     ["hadi","umar","asad"],
//     ["noman","umair","touseef"]
// ]
// for(var w=0;w<record.length;w++){
//     document.writeln(`class${w+1}:`)
//     for(var t=0;t<record[w].length;t++){
//         document.writeln(`
//             ${record[w][t]}
//             `)
//     }
//     document.writeln("<br>")
// }


// task 5 
// var array = [
//     [1,2,3,4,5,6,7,8,9,0,6,5,4,14,4,3,2,1,5],
//     [4,14,4,3,2,1,5],
//     [4,14,4,3,2,1,54,14,4,3,2,1,5]
// ]
// let res = 0;
// for(var r=0;r<array.length;r++){
//     for(var s=0;s<array[r].length;s++){
//         res += array[r][s]
//     }
// }
// document.writeln(res)


// task 6 
// var fruits = [
//     ["mango","apple"],
//     ["litchi","banana"],
//     ["anaar","cake"]
// ]
// for(var u=0;u<fruits.length;u++){
//     for(var a=0;a<fruits[u].length;a++){
//         document.writeln(fruits[u][a])
//         if(!(a==fruits[u].length-1)){
//             document.writeln(",")
//         }
//     }
//     if(!(u==fruits.length-1)){
//     document.writeln("and")
//     }
// }

// task 7 
//  var fruits = [
//     ["mango","apple"],
//     ["litchi","banana"],
//     ["anaar","cake","dhsh"]
// ]
// var count = 0;
// for(var e=0;e<fruits.length;e++){
// count += fruits[e].length
// }
// document.writeln(count)

// task 8 
// var leagues = ["PSL","IPL","BBL"]
// var teams = [
//  [
//   "Karachi Kings",
//   "Lahore Qalandars",
//   "Islamabad United",
//   "Peshawar Zalmi",
//   "Quetta Gladiators",
//   "Multan Sultans"
// ],
// [
//   "Chennai Super Kings",
//   "Mumbai Indians",
//   "Royal Challengers Bengaluru",
//   "Kolkata Knight Riders",
//   "Rajasthan Royals",
//   "Delhi Capitals",
//   "Punjab Kings",
//   "Sunrisers Hyderabad",
//   "Gujarat Titans",
//   "Lucknow Super Giants"
// ],
// [
//   "Sydney Sixers",
//   "Sydney Thunder",
//   "Melbourne Stars",
//   "Melbourne Renegades",
//   "Perth Scorchers",
//   "Brisbane Heat",
//   "Adelaide Strikers",
//   "Hobart Hurricanes"
// ]

// ]
// var teamImages = [
//   [
//     "https://mir-s3-cdn-cf.behance.net/project_modules/hd/550dcd35520025.5b83fcdb906b0.jpg",
//     "https://upload.wikimedia.org/wikipedia/en/6/63/Lahore_Qalandars.png",
//     "https://i.brecorder.com/primary/2022/01/61f7023b7376d.jpg",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScdK0kKJ1NJwf6n9RPOhlld0KhZolu0siYaw&s",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbsqYHrQlmcg_tzbOIt981PBJb4moM9ASpSg&s",
//     "https://upload.wikimedia.org/wikipedia/en/7/7f/MultanSultans.png"
//   ],
//   [
//     "https://5.imimg.com/data5/SELLER/Default/2024/3/404147864/NA/ML/IX/4400196/ipl-team-flag-500x500.jpeg",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKH3a-Un9bVool7w1E_LDALM27ww8KVlPa2A&s",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpO96xIfji-1t2U865NhlnzZuwvQjOimwnIQ&s",
//     "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5WyaHMjDn35h9A3cfD25eNkfNZkTpENcW_N_pk3TL460mAdppeXHGdwnwPAkmMNCof55uzsOa4YaGiH8H5bVp8fs7ig5bNeWalXp88kGxaRiMHNrjkA_o9jQ0j-BHKzTzL2k1eIFpdmk/s0/Kolkata_Knight_Riders_flag.gif",
//     "https://upload.wikimedia.org/wikipedia/en/thumb/5/5c/This_is_the_logo_for_Rajasthan_Royals%2C_a_cricket_team_playing_in_the_Indian_Premier_League_%28IPL%29.svg/1200px-This_is_the_logo_for_Rajasthan_Royals%2C_a_cricket_team_playing_in_the_Indian_Premier_League_%28IPL%29.svg.png",
//     "https://5.imimg.com/data5/SELLER/Default/2024/4/414901449/ZK/NG/RN/721167/jute-drawstring-bag.jpg",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Y55fa8eVRdm2EnECPB1nGv41nXpPls6VXw&s",
//     "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/6cc9fc11853659.562536dbd97cf.jpg",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9ECUtFwnVDwQX8B5WQNdcmL75lAT0iZS4CQ&s",
//     "https://upload.wikimedia.org/wikipedia/en/a/a9/Lucknow_Super_Giants_IPL_Logo.svg"
//   ],
//   [
//     "https://www.sydneysixers.com.au/resources/ver/v1.24.42/assets/sydney-sixers/share-card.jpg",
//     "https://upload.wikimedia.org/wikipedia/en/thumb/8/86/Sydney_Thunder_logo.svg/1200px-Sydney_Thunder_logo.svg.png",
//     "https://upload.wikimedia.org/wikipedia/en/archive/2/2d/20231203125020%21WBBL05CapLogoStars.svg",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4jTcPanXQdneQsdX8kn_n46deVdvQkv5kOA&s",
//     "https://cdn2.vectorstock.com/i/1000x1000/96/81/perth-city-flag-scotland-vector-32119681.jpg",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv1OpSwTQkIElv2_4piOCqCGCeq-gNgJK0ng&s",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Jj5uym3ThoKISMBt8jPvQAZRSE40SXrj0g&s",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAImjB4Lx32mj7cr-wPVv9_a8AB8n5rR3VJw&s"
//   ]
// ];

// var captains = [
// [
    
//    "Shaheen Shah Afridi",
//    "Babar Azam",
//    "Mohammad Rizwan",
//    "David Warner",
//    "Shadab Khan",
//    "Saud Shakeel"
// ],
// [
//   "Ruturaj Gaikwad",
//   "Axar Patel",
//   "Shubman Gill",
//   "Ajinkya Rahane",
//    "Rishabh Pant",
//   "Hardik Pandya",
//   "Shreyas Iyer",
//    "Sanju Samson",
//    "Rajat Patidar",
//   "Pat Cummins"
// ],
// [
//    "Matthew Short",
//   "Usman Khawaja",
//   "Matthew Wade",
//   "Will Sutherland",
//   "Marcus Stoinis",
//   "Ashton Turner",
//   "Moises Henriques",
//   "David Warner"
// ]
// ]

// document.writeln(`<div class='container'>`)
// for(var i=0;i<leagues.length;i++){
//     document.writeln(`
//         <div class='row mt-5 mb-3'>
//       <h1 class='text-center' style='font-size:3.5rem;'>${leagues[i]} Teams</h1>
//         `)
//         for(var j=0;j<teams[i].length;j++){
//             document.writeln(`
//                 <div class='col col-xl-4 col-lg-4 col-md-6 col-sm-6 col-12 p-2'>
//                 <div class="card" style="width: 18rem;">
//   <img src="${teamImages[i][j]}" class="card-img-top" alt="...">
//   <div class="card-body">
//   <h5 class="card-title one">Teams</h5>
//     <h5 class="card-title o">${teams[i][j]}</h5>
//     <h5 class="card-title two">Captains</h5>
//     <h5 class="card-title t">${captains[i][j]}</h5>
//   </div>
// </div>
//                 </div>
//                 `)
//         }
// }


// task 9 
// var studentMarks = [
//   [85, 90, 78, 92, 88],   // Student 1
//   [70, 65, 80, 75, 72],   // Student 2
//   [95, 98, 100, 92, 96],  // Student 3
//   [60, 55, 58, 62, 64],   // Student 4
//   [88, 84, 82, 90, 86]    // Student 5
// ];
// var avgArr = [];
// var avgSum = 0;
// var avg = 0;
// for(var i=0;i<studentMarks.length;i++){
//   avgSum = 0;
//   for(var p=0;p<studentMarks[i].length;p++){
//   avgSum += studentMarks[i][p]
//   }
//   avg = avgSum/studentMarks[i].length
//   avgArr.push(avg)
// }

// console.log(avgArr)

// task 10
// var countries = [
//   ["Pakistan", "Karachi", "Lahore", "Islamabad"],
//   ["India", "Mumbai", "Delhi", "Bangalore"],
//   ["China", "Beijing", "Shanghai", "Guangzhou"],
//   ["USA", "New York", "Los Angeles", "Chicago"],
//   ["UK", "London", "Manchester", "Birmingham"]
// ];
// var result = "";
// for(var y=0;y<countries.length;y++){
//   result += `${countries[y].join(" ")}\n`
// }
// console.log(result)

// task 11 
// var binaryArray = [
//   [1, 0, 1, 1, 0],
//   [0, 1, 0, 0, 1],
//   [1, 1, 1, 0, 0],
//   [0, 0, 1, 1, 1]
// ];
// var count0 = 0
// var count1 = 0 
// for(var r=0;r<binaryArray.length;r++){
//   for(var b=0;b<binaryArray[r].length;b++){
// binaryArray[r][b]==1?count1++:count0++;
//   }
// }
// console.log(count1 , count0)

// task 12 
// var names = [
//   ["Sara", "Ali", "Sami", "Nida"],
//   ["Shan", "Bilal", "Saba", "Hina"],
//   ["Sameer", "Tariq", "Sonia", "Umer"],
//   ["Saad", "Kiran", "Fahad", "Suleman"]
// ];
// var namesOfSArr = [];
// for(var u=0;u<names.length;u++){
//   for(var g=0;g<names[u].length;g++){
//     if(names[u][g].startsWith("S")){
//       namesOfSArr.push(names[u][g])
//     }
//   }
// }

// console.log(namesOfSArr)

// task 13 
// var arrays = [
//   [1, 2, 3],
//   [4, 5],
//   [6, 7, 8, 9],
//   [10]
// ];

// var finalArr = []
// for(var t=0;t<arrays.length;t++){
//   for(var i=0;i<arrays[t].length;i++){
//  finalArr.push(arrays[t][i])
//   }
 
// }

// console.log(finalArr)


// task 14 
// var arr = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
//   [10, 11, 12]
// ];
// var newArr = [];
// newArr = arr.reverse()
// console.log(newArr)

// task 15 
// for(var i=1;i<=10;i++){
//   for(var f=1;f<=10;f++){
//     document.writeln(`${i} x ${f} = ${i*f}<br>`)
//   }
//   document.writeln("<br><br><br>")
// }

// task 16 
// for(var i=0;i<4;i++){
//   for(var j=0;j<=i;j++){
//  document.writeln("*")
//   }
//   document.writeln("<br>")
// }

// task 17 
// var count = 1;
// for(var i=0;i<5;i++){
// for(var j=0;j<=i;j++){
// document.writeln(count)
// }
// count++
// document.writeln("<br>")
// }

// task 18 
// var count = 1;
// for(var i=0;i<5;i++){
//   count = 1;
//   for(var j=0;j<=i;j++){
//     document.writeln(count)
//     count++
//   }
//   document.writeln("<br>")
// }

// task 19 
// var studentMarks = [
//   [85, 90, 78],  // Student 1
//   [70, 65, 60],  // Student 2
//   [95, 92, 88],  // Student 3
//   [55, 60, 58],  // Student 4
//   [80, 85, 82]   // Student 5
// ];
// var resArr = []; 
// var sum = 0;
// var gradeArr = [];
// for(var i=0;i<studentMarks.length;i++){
//   for(var d=0;d<studentMarks[i].length;d++){
//   sum += studentMarks[i][d]
//   }
//   resArr.push(sum)
//   if(sum >=250){
//     gradeArr.push("A")
//   }
//   else if(sum >=200){
//     gradeArr.push("B")
//   }
//   else if(sum >=150){
//     gradeArr.push("C")
//   }
//   else if(sum >=100){
//     gradeArr.push("D")
//   }
//   else if(sum <100){
//     gradeArr.push("Fail")
//   }

//   sum = 0;
// }
// console.log(resArr)
// console.log(gradeArr)
// for(var u=0;u<gradeArr.length;u++){
//   document.writeln(`total Number ${resArr[u]}<br>grade ${gradeArr[u]}`)
//   document.writeln("<br><br><br>")
// }

// task 20 
// var teams = [
//   ["Pakistan", "Babar Azam", "Shaheen Afridi", "Mohammad Rizwan"],
//   ["India", "Virat Kohli", "Rohit Sharma", "Jasprit Bumrah"],
//   ["Australia", "Pat Cummins", "David Warner", "Steve Smith"],
//   ["England", "Jos Buttler", "Ben Stokes", "Jofra Archer"],
//   ["South Africa", "Temba Bavuma", "Kagiso Rabada", "Quinton de Kock"]
// ];

// for(var i=0;i<teams.length;i++){
//   document.writeln(`${teams[i].join(" ")}<br>`)
// }

// task 21 
// arrayA = [
//   [1, 2, 3],
//   [4, 5, 6]
// ]

// arrayB = [
//   [7, 8, 9],
//   [1, 2, 3]
// ]
// var subArr1 = [];
// var subArr2 = [];
// var combinedArr = [];
// var sum = 0;
 
// for(var y=0;y<arrayA.length;y++){
//   sum = 0;
//   for(var i=0;i<arrayA[y].length;i++){
//   sum = arrayA[y][i] + arrayB[y][i]
//   subArr1.push(sum)
//   }
//   combinedArr.push(subArr1)
//   subArr1 = []
//   subArr1 = subArr2
// }
// console.log(combinedArr)

// task 22 
// var school = [
//   ["Computer Science",
//     ["Ali", "Sara", "Sami","Class 1"],      
//     ["Bilal", "Hina", "Tariq","Class 2"]    
//   ],
//   [ "Mathematics",
//     ["Kiran", "Fahad", "Usman","Class 1"],  
//     ["Saba", "Noman", "Rida","Class 2"]    
//   ],
//   [  "Physics",
//     ["Hamza", "Shan", "Zoya","Class 1"],    
//     ["Areeba", "Imran", "Dua","Class 2"]    
//   ]
// ];
// // var arr1,arr2,arr3,arr4,arr5,arr6 = [];
// for(var i=0;i<school.length;i++){
//    document.writeln(`${school[i][0]}:<br>`)
//   for(var j=1;j<school[i].length;j++){
//     document.writeln(`${school[i][j].join(",")}<br>`)
//     }
//     document.writeln("<br><br>")
//   }


