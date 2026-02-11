const libri = [
  { titolo: "Il Signore degli Anelli", autore: "J.R.R. Tolkien", pagine: 1178 },
  { titolo: "1984", autore: "George Orwell", pagine: 328 },
  { titolo: "Harry Potter e la Pietra Filosofale", autore: "J.K. Rowling", pagine: 223 },
  { titolo: "Il Piccolo Principe", autore: "Antoine de Saint-Exupéry", pagine: 96 },
  { titolo: "La Divina Commedia", autore: "Dante Alighieri", pagine: 798 }
];

libri.forEach(libro => {
    const {titolo, autore} = libro
    console.log(titolo, autore)
})

for (const i in libri) {
    let count = 0

    for (const prop in libri[i]) { 
        count++
    }
    console.log(`libro ${i} numero proprietà ${count}`)
}

const numeri = [5, 12, 8, 20, 7, 3, 10];

for (let index = 0; index < numeri.length; index++) {
    const elemento = numeri[index];

    if (elemento % 2 === 0) {
        console.log(elemento)
    }
}