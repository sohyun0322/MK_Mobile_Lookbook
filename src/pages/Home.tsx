import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal';
import { collections } from '../data'
import Photo from '../components/Photo'
import { useEffect } from 'react';
export default function Home(){
 useEffect(() => {
  const elements = document.querySelectorAll('.scroll-reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}, []);   
 return <main className="page home"><h1>LOOKBOOK</h1><div className="collection-list">
{collections.map((c, i) => (
  <Reveal key={c.id}>
    <Link
      to={'/lookbook/' + c.id}
      state={{ from: '/' }}
      aria-label={c.title}
    >
      <Photo
        key={c.cover}
        src={c.cover}
        alt={c.title}
        className="collection-cover"
        tone={['#d7d7d7', '#e4e4e4', '#c9c9c9'][i % 3]}
      />
    </Link>
  </Reveal>
))}</div></main>
}
