// FILE: components/home/ReviewsSection.tsx
import Image from 'next/image'

export default function ReviewsSection() {
  const reviews = [
    { seed: 'kavitha', name: 'Kavitha Rajanayagam', location: 'Jaffna', rating: 5, text: 'Best mobile shop in Jaffna. Bought my iPhone 15 and got it delivered the same afternoon. Genuine product with full warranty. Highly recommended.', product: 'iPhone 15 128GB' },
    { seed: 'pradeep', name: 'Pradeep Selvam', location: 'Vavuniya', rating: 5, text: 'Ordered Samsung Galaxy A56 online, arrived in perfect condition within 2 days. Much better price than Colombo shops. Will buy again.', product: 'Samsung Galaxy A56 5G' },
    { seed: 'anitha', name: 'Anitha Krishnaswamy', location: 'Point Pedro', rating: 4, text: 'Replaced my AirPods under warranty without any issues. Staff were polite and professional. Lucky Mobile is the most trustworthy shop in the North.', product: 'AirPods Pro 2nd Gen' }
  ]

  return (
    <section style={{ background: 'var(--c-bg)', padding: '64px 0' }}>
      <div className="lm-container">
        
        <div style={{ marginBottom: '32px' }}>
          <span style={{ fontFamily: 'var(--font-poppins)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--c-saffron)', display: 'block', marginBottom: '8px' }}>
            CUSTOMER LOVE
          </span>
          <h2 style={{ fontFamily: 'var(--font-poppins)', fontSize: '24px', fontWeight: 700, color: 'var(--c-text)' }}>
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {reviews.map((review, i) => (
            <div key={i} style={{ background: 'var(--c-white)', border: '1.5px solid var(--c-border)', borderRadius: '14px', padding: '22px', transition: 'border-color 0.2s' }} className="hover:border-[var(--c-border-2)]">
              
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
                <Image 
                  src={`https://api.dicebear.com/7.x/notionists/svg?seed=${review.seed}&backgroundColor=f7f7f9`} 
                  alt={review.name} 
                  width={44} 
                  height={44} 
                  style={{ borderRadius: '50%', background: 'var(--c-bg)' }} 
                  unoptimized
                />
                <div>
                  <h4 style={{ fontFamily: 'var(--font-poppins)', fontSize: '14px', fontWeight: 700, color: 'var(--c-text)' }}>{review.name}</h4>
                  <p style={{ fontFamily: 'var(--font-poppins)', fontSize: '12px', color: 'var(--c-text-3)' }}>{review.location}</p>
                </div>
              </div>

              <div style={{ marginBottom: '10px', fontSize: '13px', color: 'var(--c-saffron)' }}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </div>

              <p style={{ fontFamily: 'var(--font-poppins)', fontSize: '13px', color: 'var(--c-text-2)', lineHeight: 1.62, fontStyle: 'italic' }}>
                "{review.text}"
              </p>

              <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: '12px', marginTop: '14px' }}>
                <span style={{ fontFamily: 'var(--font-poppins)', fontSize: '11px', color: 'var(--c-text-3)' }}>
                  Verified Purchase – {review.product}
                </span>
              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}