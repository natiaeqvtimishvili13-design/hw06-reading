// reading.js - a week of reading

let sum = 0;       // წაკითხული გვერდების ჯამი
let bigDays = 0;   // დღეები, როცა 13-ზე მეტი გვერდი წავიკითხეთ
let activeDays = 0; // რეალურად ნაკითხი დღეების რაოდენობა (მე-4 დღის გარეშე)

for (let day = 1; day <= 7; day++) {
  // ნაბიჯი 5: მე-4 დღე დასვენების დღეა, ვტოვებთ continue-თი
  if (day === 4) {
    continue;
  }

  const pages = 10 + day; // პირველ დღეს 11, მეორეზე 12 და ა.შ.
  sum += pages;           // ვუმატებთ ჯამს
  activeDays++;           // ვთვლით, რომ ამ დღეს ვიკითხეთ

  // ნაბიჯი 3: თუ 13-ზე მეტია, ვზრდით bigDays მთვლელს
  if (pages > 13) {
    bigDays++;
  }
}

// ნაბიჯი 4: საშუალოს გამოთვლა ციკლის შემდეგ
const average = sum / activeDays;

console.log(`ჯამი: ${sum} გვერდი`);
console.log(`13-ზე მეტგვერდიანი დღეები: ${bigDays}`);
console.log(`საშუალო (6 დღეზე): ${average.toFixed(2)} გვერდი`);

// ნაბიჯი 6: 200-გვერდიანი წიგნის წაკითხვა while ციკლით
let totalPagesRead = 0;
let daysToFinish = 0;

while (totalPagesRead < 200) {
  totalPagesRead += 15;
  daysToFinish++;
}

console.log(`200-გვერდიან წიგნს წაიკითხავ: ${daysToFinish} დღეში`);