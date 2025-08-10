import Image from 'next/image';

export default function Projects() {
  return (
    <div>
      <h1>My Projects</h1>
      <div>
        <Image src="/project1.jpg" alt="Project 1" width={300} height={200} />
        <p>Project 1 description here...</p>
      </div>
      <div>
        <Image src="/project2.jpg" alt="Project 2" width={300} height={200} />
        <p>Project 2 description here...</p>
      </div>
    </div>
  );
}