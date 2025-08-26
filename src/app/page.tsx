import React from 'react';
import Intro from '@/components/ui/intro';
import { MDXRemote } from 'next-mdx-remote/rsc';

export default function Home() {
  const content = `
  # This is a Markdown heading 
  `
  return (
    <section className="py-20 ">
      <div className="container  max-w-3xl">
        <div className="text-3xl font-bold ">
          <Intro />
          <MDXRemote source={content} />
        </div>
      </div>
    </section>
  )
}



