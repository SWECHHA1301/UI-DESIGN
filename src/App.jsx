import Section1 from "./Components/section1/Section1.jsx";
import Section2 from "./Components/section2/Section2.jsx";

const App = () => {

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      imtro: 'Motivated professional with strong problem-solving skills, a learning mindset, and a passion for technology, collaboration, and continuous growth.',
      tag: 'Satisfied',
      color:'blue'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      imtro: 'Motivated professional with strong problem-solving skills, a learning mindset, and a passion for technology, collaboration, and continuous growth.',
      tag: 'Underserved',
      color:'lightseagreen'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      imtro: 'Motivated professional with strong problem-solving skills, a learning mindset, and a passion for technology, collaboration, and continuous growth.',
      tag: 'Underbanked',
      color:'lightcoral'
    },
  ]
  return (

    <>
      <Section1 users={users} />
      <Section2 />
    </>
  )
}

export default App
