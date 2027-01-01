'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Review, CreateReviewInput } from '@/types/review.types';
import { reviewSchema } from '@/lib/validations/product';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { toast } from 'sonner';
import { FaTrash, FaEdit, FaPlus, FaSearch } from 'react-icons/fa';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useSession } from '@/components/providers/SessionProvider';
import PageContainer from '@/components/layout/page-container';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, Star } from 'lucide-react';

type Editor = { review: Review | null; inline: boolean };
type SortOrder = 'newest' | 'highest' | 'lowest';

export default function ReviewsPage() {
  const router = useRouter();
  const { user } = useSession();
  const isMobile = useIsMobile();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [rating, setRating] = useState('all');
  const [order, setOrder] = useState<SortOrder>('newest');
  const [editor, setEditor] = useState<Editor | null>(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/sign-in');
      return;
    }
    fetchReviews();
  }, [router, user]);

  const fetchReviews = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/reviews');
      if (!response.ok) throw new Error('Failed to fetch reviews');
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid reviews response');
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setError('Failed to fetch reviews');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const query = searchQuery.trim().toLowerCase();
  const filteredReviews = reviews.filter(
    (review) =>
      (rating === 'all' || review.rating === Number(rating)) &&
      (review.name.toLowerCase().includes(query) ||
        review.content.toLowerCase().includes(query))
  );
  // The API returns newest first. Sort only the filtered copy, keeping ties in that order.
  if (order !== 'newest') {
    filteredReviews.sort((a, b) =>
      order === 'highest' ? b.rating - a.rating : a.rating - b.rating
    );
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this review?')) return;

    setDeletingId(id);
    try {
      const response = await fetch(`/api/reviews/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete review');

      toast.success('Review deleted successfully');
      setReviews((rows) => rows.filter((row) => row.id !== id));
    } catch (error) {
      console.error('Error deleting review:', error);
      toast.error('Failed to delete review');
    } finally {
      setDeletingId(null);
    }
  };

  const closeEditor = () => {
    setEditor(null);
    setFormError('');
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor || saving) return;

    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') ?? '').trim();
    if (!name) {
      setFormError('Enter a name.');
      return;
    }
    const parsed = reviewSchema.safeParse({
      rating: Number(fields.get('rating')),
      content: String(fields.get('content') ?? '').trim()
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0].message);
      return;
    }

    const input: CreateReviewInput = { name, ...parsed.data };
    const { review } = editor;
    setSaving(true);
    setFormError('');
    try {
      const response = await fetch(
        review ? `/api/reviews/${review.id}` : '/api/reviews',
        {
          method: review ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input)
        }
      );
      if (!response.ok) throw new Error('Failed to save review');
      const saved: Review = await response.json();
      setReviews((rows) =>
        review
          ? rows.map((row) => (row.id === review.id ? saved : row))
          : [saved, ...rows]
      );
      toast.success(
        review ? 'Review updated successfully' : 'Review created successfully'
      );
      closeEditor();
    } catch {
      setFormError('Could not save this review. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const busy = !!editor || !!deletingId;
  const form = editor && (
    <form className='space-y-4' onSubmit={handleSave} aria-busy={saving}>
      <div className='grid gap-3 sm:grid-cols-[1fr_8rem]'>
        <div>
          <Label htmlFor='review-name'>Name</Label>
          <Input
            id='review-name'
            name='name'
            defaultValue={editor.review?.name}
            disabled={saving}
            required
            autoFocus
          />
        </div>
        <div>
          <Label htmlFor='review-rating'>Rating (1–5)</Label>
          <Input
            id='review-rating'
            name='rating'
            type='number'
            min='1'
            max='5'
            step='0.5'
            defaultValue={editor.review?.rating}
            disabled={saving}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor='review-content'>Content</Label>
        <Textarea
          id='review-content'
          name='content'
          defaultValue={editor.review?.content}
          disabled={saving}
          minLength={10}
          required
          rows={4}
        />
      </div>
      {formError && (
        <p role='alert' className='text-sm text-destructive'>
          {formError}
        </p>
      )}
      <div className='flex flex-wrap justify-end gap-2'>
        <Button
          variant='outline'
          type='button'
          disabled={saving}
          onClick={closeEditor}
        >
          Cancel
        </Button>
        <Button type='submit' disabled={saving}>
          {saving ? 'Saving…' : editor.review ? 'Save changes' : 'Add Review'}
        </Button>
      </div>
    </form>
  );

  return (
    <PageContainer>
      <div className='flex w-full min-w-0 flex-col gap-4'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h1 className='text-xl font-bold sm:text-2xl'>Manage Reviews</h1>
          <Button
            className='w-full xs:w-auto'
            disabled={loading || !!error || busy}
            onClick={() => setEditor({ review: null, inline: false })}
          >
            <FaPlus aria-hidden /> Add Review
          </Button>
        </div>

        <Dialog
          open={!!editor && !editor.inline}
          onOpenChange={(open) => {
            if (!open && !saving) closeEditor();
          }}
        >
          <DialogContent className='max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg'>
            <DialogHeader>
              <DialogTitle>
                {editor?.review ? 'Edit Review' : 'Add New Review'}
              </DialogTitle>
              <DialogDescription>
                {editor?.review
                  ? 'Update the name, rating or review content.'
                  : 'Create a new customer review.'}
              </DialogDescription>
            </DialogHeader>
            {!editor?.inline && form}
          </DialogContent>
        </Dialog>

        <div className='grid grid-cols-2 gap-2 lg:grid-cols-[1fr_10rem_11rem]'>
          <div className='relative col-span-2 lg:col-span-1'>
            <FaSearch
              className='absolute left-3 top-3 h-3.5 w-3.5 text-muted-foreground'
              aria-hidden
            />
            <Input
              aria-label='Search reviews'
              placeholder='Search reviews...'
              className='pl-9'
              value={searchQuery}
              disabled={editor?.inline}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select
            value={rating}
            onValueChange={setRating}
            disabled={editor?.inline}
          >
            <SelectTrigger aria-label='Filter by rating'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All ratings</SelectItem>
              {[5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1].map((value) => (
                <SelectItem key={value} value={String(value)}>
                  {value} {value === 1 ? 'star' : 'stars'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={order}
            onValueChange={(value: SortOrder) => setOrder(value)}
            disabled={editor?.inline}
          >
            <SelectTrigger aria-label='Sort reviews'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='newest'>Newest first</SelectItem>
              <SelectItem value='highest'>Highest rated</SelectItem>
              <SelectItem value='lowest'>Lowest rated</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardHeader className='p-4 sm:p-6'>
            <CardTitle aria-live='polite'>
              Reviews{!loading && !error && ` (${filteredReviews.length})`}
            </CardTitle>
          </CardHeader>
          <CardContent className='px-4 pb-4 sm:px-6 sm:pb-6'>
            {loading ? (
              <div role='status' className='space-y-3'>
                <span className='sr-only'>Loading reviews…</span>
                {[0, 1, 2].map((index) => (
                  <Skeleton key={index} className='h-20 w-full lg:h-14' />
                ))}
              </div>
            ) : error ? (
              <div className='flex flex-wrap items-center gap-3' role='alert'>
                <span className='text-destructive'>{error}</span>
                <Button variant='outline' onClick={fetchReviews}>
                  Retry
                </Button>
              </div>
            ) : filteredReviews.length === 0 ? (
              <p role='status' className='text-muted-foreground'>
                No reviews found
              </p>
            ) : (
              <div className='grid min-w-0 [&>div]:rounded-lg [&>div]:border lg:[&>div]:max-h-[60dvh]'>
                <Table className='block lg:table lg:table-fixed'>
                  <TableHeader className='sticky top-0 z-10 hidden bg-background lg:table-header-group'>
                    <TableRow>
                      <TableHead className='w-[25%] pl-4'>Name</TableHead>
                      <TableHead className='w-20'>Rating</TableHead>
                      <TableHead>Content</TableHead>
                      <TableHead className='w-28'>Date</TableHead>
                      <TableHead className='w-28 pr-4 text-right'>
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className='block lg:table-row-group'>
                    {filteredReviews.map((review) =>
                      editor?.inline && editor.review?.id === review.id ? (
                        <TableRow
                          key={review.id}
                          className='block lg:table-row'
                        >
                          <TableCell
                            colSpan={5}
                            className='block bg-muted/50 p-4 lg:table-cell'
                          >
                            {form}
                          </TableCell>
                        </TableRow>
                      ) : (
                        <TableRow
                          key={review.id}
                          className='grid grid-cols-[minmax(0,1fr)_auto] items-center p-2 odd:bg-muted/30 lg:table-row'
                        >
                          <TableCell className='min-w-0 lg:pl-4'>
                            <div className='flex items-center gap-2'>
                              <Avatar className='size-8'>
                                <AvatarFallback>
                                  {review.name.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <span
                                className='truncate font-medium'
                                title={review.name}
                              >
                                {review.name}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className='flex items-center justify-end gap-1 lg:justify-start'>
                              <Star
                                className='h-4 w-4 fill-yellow-400 text-yellow-400'
                                aria-hidden
                              />
                              <span>
                                {review.rating.toFixed(1)}
                                <span className='sr-only'> out of 5 stars</span>
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className='col-span-2'>
                            <p className='line-clamp-3 [overflow-wrap:anywhere] lg:line-clamp-2'>
                              {review.content}
                            </p>
                          </TableCell>
                          <TableCell className='text-xs text-muted-foreground lg:text-sm'>
                            {new Date(review.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell className='text-right lg:pr-4'>
                            <div className='flex justify-end gap-1'>
                              <Button
                                variant='ghost'
                                size='icon'
                                aria-label={`Edit review by ${review.name}`}
                                disabled={busy}
                                onClick={() =>
                                  setEditor({ review, inline: !isMobile })
                                }
                              >
                                <FaEdit />
                              </Button>
                              <Button
                                variant='ghost'
                                size='icon'
                                aria-label={`Delete review by ${review.name}`}
                                disabled={busy}
                                onClick={() => handleDelete(review.id)}
                              >
                                {deletingId === review.id ? (
                                  <LoaderCircle className='animate-spin' />
                                ) : (
                                  <FaTrash />
                                )}
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
