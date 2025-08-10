import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <h1>Hi, I’m Bestie 💜</h1>
      <Image src="/profile.jpg" alt="Profile" width={150} height={150} />
      <p>Welcome to my portfolio! Explore my work below.</p>
      <nav>
        <Link href="/about">About</Link> |{' '}
        <Link href="/projects">Projects</Link> |{' '}
        <Link href="/contact">Contact</Link>
      </nav>
    </div>
  );
}