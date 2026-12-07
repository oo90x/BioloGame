export const MAX_SCORE = 8;
export const START_IMAGE = "../image/topo0.jpg";

// ปุ่ม/ไอคอนที่ใช้ใน shop & track ด้านล่าง (รวมถึง id ที่ใช้ตอบ)
export const CATALOG = [
  { id: "topoisomerase", name: "Topoisomerase", img: "../image/newenzyme/topoisomerase.png" },
  { id: "helicase",      name: "Helicase",      img: "../image/newenzyme/helicase.png" },
  { id: "SSB_Protein",   name: "SSB Protein",   img: "../image/newenzyme/ssb.png" },
  { id: "primase",       name: "Primase",       img: "../image/newenzyme/primase.png" },
  { id: "dna_pol_iii",   name: "DNA Polymerase III", img: "../image/newenzyme/pol3.png" },
  { id: "dna_pol_i",     name: "DNA Polymerase I",   img: "../image/newenzyme/pol1.png" },
  { id: "ligase",        name: "Ligase",        img: "../image/newenzyme/ligase.png" },
  { id: "ribosome",      name: "Ribosome",      img: "../image/newenzyme/ribosome.png" },
  { id: "RNA_Polymerase", name: "RNA Polymerase", img: "../image/newenzyme/rnapolymerase.png" },
  { id: "Transcription_Factor", name: "Transcription Factor", img: "../image/newenzyme/transcriptionfactor.png" },
  { id:"oxidoreductase", name:"Oxidoreductase", img:"../image/newenzyme/oxidoreductase.png" },
  { id:"amylase", name:"Amylase", img:"../image/amylase.png" },
  { id: "modification", name: "5' cap & poly A-tail & Splicing", img: "../image/newenzyme/fivecap.png" },
  { id: "tRNA", name: "tRNA", img: "../image/newenzyme/trna.png" },
  { id: "mRNA", name: "mRNA", img: "../image/newenzyme/mrna.png" },

];




// ยูทิลของโหมดนี้
function complementBase(b){
  if (b==='A') return 'T';
  if (b==='T') return 'A';
  if (b==='C') return 'G';
  if (b==='G') return 'C';
  return '';
}
function genDNA(n=6){
  const B = ['A','T','C','G'];
  let s = '';
  for (let i=0;i<n;i++) s += B[Math.floor(Math.random()*B.length)];
  return s;
}

export const STEPS = [
  {
    id: 1,
    correctId: 'topoisomerase',
    idleMsg: 'Choose an enzyme to proceed...',
    okMsg: 'Great! DNA is relaxing…',
    wrongMsg: 'Silly you! DNA is still super coiled.',

    onCorrect(ctx) {
      
      ctx.setSequence(
        ['../image/topo1.jpg','../image/topo2.jpg','../image/topo3.jpg','../image/topo4.jpg','../image/uncoiledDNA.jpg'],
        [0,400,800,1200,1700]
      );
    }
  },

  {
    id: 2,
    correctId: 'helicase',
    idleMsg: 'Separate the DNA strands.',
    okMsg: 'Nice! the DNA strands are now separated.',
    wrongMsg: 'Your DNA is still double helix; you cannot proceed the replication like this!',
    image: '../image/helicase.jpg',
  },

  {
    id: 3,
    correctId: 'SSB_Protein',
    idleMsg: 'The DNA strands seems like rejoining try to do something first.',
    okMsg: 'Nice! SSB keeps strands apart.',
    wrongMsg: 'Your DNA strands are rejoining. Try another enzyme.',
    image: '../image/ssb.jpg'
  },

  {
    id: 4,
    correctId: 'primase',
    idleMsg: 'Enzymes are looking for a place to start.',
    okMsg: 'Good! Primers are in.',
    wrongMsg: 'Seems like your enzymes do not know where to begin???',
    image: '../image/primase.jpg'
  },

  {
    id: 5,
    correctId: 'dna_pol_iii',
    idleMsg: 'Choose enzyme to add nucleotides after primers.',
    okMsg: 'DNA Polymerase III is ready. Enter the complementary strand.',
    wrongMsg: 'The strands are not yet completed.',
    image: '../image/dnapol3.jpg'
  },

  {
    id: 6,
    idleMsg: 'Time to add nucleotides!',
    image: '../image/dnapol3.jpg',
    requiresInput: true,
    prompt: 'Enter the complementary strand and press CHECK.',
    onEnter(ctx){
      ctx.image('../image/dnapol3.jpg');
      ctx.templateDNA = genDNA(6);
      ctx.randomDNABox.textContent = `Template Strand: ${ctx.templateDNA}`;
      ctx.userInput.value = '';
      ctx.inputBox.classList.remove('hidden');
    },
    validate(ctx, input){
      const okPattern = /^[ATCG]{6}$/;
      if(!okPattern.test(input)) return { ok:false, msg:'Use only A, T, C, G (length 6). Try again!' };
      const correct = ctx.templateDNA.split('').map(complementBase).join('');
      if(input !== correct) return { ok:false, msg:'Incorrect complementary strand. Try again!' };
      return { ok:true };
    },
    onInputCorrect(ctx){
      ctx.image('../image/completestrand.jpg');
      ctx.inputBox.classList.add('hidden');
    }
  },

  {
    id: 7,
    correctId: 'dna_pol_i',
    idleMsg: 'There are still some primers left in the strands.',
    okMsg: 'Great! DNA Polymerase I replaced primers.',
    wrongMsg: 'There is still something a little bit off on the replicated sides. Maybe replace something?',
    image: '../image/dnapol1.jpg'
  },
  {
    id: 8,
    correctId: 'ligase',
    idleMsg: 'Quick!, join those gaps',
    okMsg: 'Congrats! Ligase sealed the gaps!',
    wrongMsg: 'The gaps have not been sealed!!',
    image: '../image/ligase.jpg',
    onAfter(ctx){
      setTimeout(()=>{
        ctx.text('You finished the game! Refresh to play again.', 'green');
        ctx.image('../image/DNA-finish.jpg');
        ctx.lock(); // ล็อกเกม ไม่ให้กดต่อ
      }, 3000);
    }
  },
];
