// Fallback: the original `project/` + `project-single/` assets were removed.
// Reuse existing images so Vite can compile.
import img1 from '../images/blog/img-1.jpg'
import img2 from '../images/blog/img-2.jpg'
import img3 from '../images/blog/img-3.jpg'
import img4 from '../images/blog/img-4.jpg'
import img5 from '../images/blog/img-5.jpg'
import img6 from '../images/blog/img-6.jpg'
import icon1 from '../images/ft-icon/1.png'
import icon2 from '../images/ft-icon/2.png'
import icon3 from '../images/ft-icon/3.png'
import icon4 from '../images/ft-icon/4.png'

const pimg1 = img1
const pimg2 = img2
const pimg3 = img3
const pimg4 = img4
const pimg5 = img5
const pimg6 = img6
const pimg7 = img1
const pimg8 = img2
const pimg9 = img3
const pimg10 = icon1
const pimg11 = icon2
const pimg12 = icon3
const pimg13 = icon4

const ps1img1 = img1
const ps1img2 = img2
const ps1img3 = img3
const ps1img4 = img4
const ps1img5 = img5
const ps1img6 = img6
const ps1img7 = img1
const ps1img8 = img2
const ps1img9 = img3

const psub1img1 = img5
const psub1img2 = img6


const Projects = [
    {
       Id:'1',
       pImg:pimg1,
       ps1img:ps1img1,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Market Research',  
       subTitle:'Business Consulting',   
    },
    {
       Id:'2',
       pImg:pimg2,
       ps1img:ps1img2,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Investment planning', 
       subTitle:'Interior Design',    
    },
    {
      Id:'3',
      pImg:pimg3,
      ps1img:ps1img3,
      psub1img1:psub1img1,
      psub1img2:psub1img2,
      title:'Business Analysis',  
      subTitle:'Business Consulting',   
   },
    {
       Id:'4',
       pImg:pimg4,
       ps1img:ps1img4,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Financial Advices',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'5',
       pImg:pimg5,
       ps1img:ps1img5,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Market Research',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'6',
       pImg:pimg6,
       ps1img:ps1img6,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Investment planning',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'7',
       pImg:pimg7,
       ps1img:ps1img7,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Business Analysis',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'8',
       pImg:pimg8,
       ps1img:ps1img8,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Financial Advices',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'9',
       pImg:pimg9,
       ps1img:ps1img9,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Investment planning',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'10',
       pImg:pimg10,
       ps1img:ps1img6,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Investment planning',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'11',
       pImg:pimg11,
       ps1img:ps1img7,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Business Analysis',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'12',
       pImg:pimg12,
       ps1img:ps1img8,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Financial Advices',  
       subTitle:'Business Consulting', 
    },
    {
       Id:'13',
       pImg:pimg13,
       ps1img:ps1img9,
       psub1img1:psub1img1,
       psub1img2:psub1img2,
       title:'Investment planning',  
       subTitle:'Business Consulting', 
    },
    
];

export default Projects;