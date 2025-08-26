import Link from 'next/link'
import Image from 'next/image'

import { formatDate } from '@/lib/utils'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getPosts, getPostBySlug } from '@/lib/posts'
import { ArrowLeftIcon } from '@radix-ui/react-icons'
import { notFound } from 'next/navigation'
import MDXContent from '@/components/ui/mdx-content'
// import NewsletterForm from '@/components/newsletter-form'


// const components = {
//     // Add any custom components you want to use in your MDX files here
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     h2: (props: any) => (
//         <h2 className='mt-8 scroll-m-20 border-b pb-1 text-3xl font-semibold tracking-tight transition-colors first:mt-0 text-red-500'>
//             {props.children}
//         </h2>
//     )
// }

export async function generateStaticParams() {
    const posts = await getPosts()
    const slugs = posts.map(post => ({ slug: post.slug }))

    return slugs
}

export default async function Post({ params }: { params: { slug: string } }) {
    const { slug } = await params
    const post = await getPostBySlug(slug)

    if (!post) {
        notFound()
    }

    const { metadata, content } = post
    const { title, image, author, publishedAt } = metadata

    return (
        <section className='pb-24 pt-32'>
            <div className='container max-w-3xl'>
                <Link
                    href='/posts'
                    className='mb-8 inline-flex items-center gap-2 text-sm font-light text-muted-foreground transition-colors hover:text-foreground'
                >
                    <ArrowLeftIcon className='h-5 w-5' />
                    <span>Back to posts</span>
                </Link>

                {image && (
                    <div className='relative mb-6 h-96 w-full overflow-hidden rounded-lg'>
                        <Image
                            src={image}
                            alt={title || ''}
                            className='object-cover'
                            fill
                        />
                    </div>
                )}

                <header>
                    <h1 className='title'>{title}</h1>
                    <p className='mt-3 text-xs text-muted-foreground'>
                        {author} / {formatDate(publishedAt ?? '')}
                    </p>
                </header>

<main className='mt-16 prose dark:prose-invert'>
                    <MDXContent source={content}  />
                </main>

                <footer className='mt-16'>
                    {/* <NewsletterForm /> */}
                </footer>
            </div>
        </section>
    )
}