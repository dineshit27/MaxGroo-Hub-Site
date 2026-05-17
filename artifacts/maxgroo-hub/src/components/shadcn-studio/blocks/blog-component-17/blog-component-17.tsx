import { ArrowRightIcon, CalendarDaysIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SectionBadge } from '@/components/ui/section-badge'

export type BlogPost = {
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  date: string
  category: string
  author: string
  authorLink: string
  blogLink: string
  categoryLink: string
}

const Blog = ({ blogPosts }: { blogPosts: BlogPost[] }) => {
  return (
    <section className='py-8 sm:py-16 lg:py-16 relative bg-white text-gray-800 overflow-hidden'>
      {/* Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#ffffff",
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.35) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className='mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-6 lg:px-8 relative z-10'>
        {/* Header */}
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="📰" label="Trending" />
          </div>
          <h2 className="my-3 text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            Related <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Post</span>
          </h2>
          <p className="text-base text-muted-foreground">
            Expand your knowledge with these hand-picked posts.
          </p>
        </div>

        {/* Tabs and Search */}
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {blogPosts.map(post => (
            <Card key={post.title} className='group h-full overflow-hidden shadow-none'>
              <CardContent className='space-y-3.5 pt-6'>
                <div className='mb-6 overflow-hidden rounded-lg sm:mb-12'>
                  <a href={post.blogLink}>
                    <img
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      className='h-59.5 w-full object-cover transition-transform duration-300 group-hover:scale-105'
                    />
                  </a>
                </div>
                <div className='flex items-center justify-between gap-1.5'>
                  <div className='text-muted-foreground flex items-center gap-1.5'>
                    <CalendarDaysIcon className='size-6' />
                    <span>{post.date}</span>
                  </div>
                  <a href={post.categoryLink}>
                    <Badge className='bg-primary/10 text-primary border-0 text-sm'>{post.category}</Badge>
                  </a>
                </div>
                <h3 className='line-clamp-2 text-lg font-medium md:text-xl'>
                  <a href={post.blogLink}>{post.title}</a>
                </h3>
                <p className='text-muted-foreground line-clamp-2'>{post.description}</p>
                <div className='flex items-center justify-between'>
                  <a href={post.authorLink} className='text-sm font-medium'>
                    {post.author}
                  </a>
                  <Button
                    size='icon'
                    variant='outline'
                    className='group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary hover:border-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300'
                    asChild
                  >
                    <a href={post.authorLink}>
                      <ArrowRightIcon className='size-4 -rotate-45' />
                      <span className='sr-only'>Read more: {post.title}</span>
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog
