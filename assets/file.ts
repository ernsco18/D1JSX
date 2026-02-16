/* 1) Quali sono i tipi primitivi principali in TypeScript?

number, string, bool, undefined, null, any

2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

let name: string = "Ernesto"
let age: number = 24
let epicode: bool  = true

3) Tipizza il parametro della seguente funzione:
const greet = (name) => { return "Ciao " + name }

type parameter = greet

4) Specifica il tipo di ritorno della seguente funzione:
const sum = (a: number, b: number) => { return a + b }

e' number

5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const calcolo_iva = (a: number) => {return ((a/100)*22)}

6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const concat_string = (a: string, b: string) => {
    return a+b.lenght
}

7) Cos'è un Type Union e come si scrive?

const var: string | number

8) Crea una variabile che possa contenere un numero, null o undefined.

const var: any

9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.

type WeekDay =
  | 'Lunedì'
  | 'Martedì'
  | 'Mercoledì'
  | 'Giovedì'
  | 'Venerdì'
  | 'Sabato'
  | 'Domenica'

10) Tipizza il seguente array di numeri nei due modi possibili:
const numbers = [1, 2, 3]

type numbers;

type numbers = 
| 1
| 2
| 3

11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

const tupleArray: [string, string, number] = ['topo', 'gigio', 100]

12) Qual è la differenza tra type e interface?

type tipizza una variabile

interface e' una spece di costruttore

13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

const obj = {
    firstname: string
    lastname: string
    age: number
}

interface Ernesto: obj = {
    firstname: Ernesto
    lastname: Scorzelli
    age: 24
}

14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

const user = {
    email: string
    phone?: string
}

15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".
17) Crea un oggetto che implementi l'interfaccia Auto.
18) Cosa sono i Generics in TypeScript?
19) È possibile avere più tipi generici in un'interfaccia?
20) Crea un'interfaccia generica per una risposta API.  
*/
