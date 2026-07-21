import { Phone, MessageCircle } from 'lucide-react'

export default function FloatingButtons() {
  return (
    <>

      {/* Floating Action Buttons (WhatsApp + Call) */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        {/* WhatsApp Call */}
        <a
          href="https://wa.me/919999999999" // Replace with actual doctor whatsapp details if provided
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg shadow-[#25D366]/20 hover:scale-110 active:scale-90 transition-all duration-300 hover-cursor-grow"
          aria-label="Chat with Dr. Manasi on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white stroke-none" />
        </a>

        {/* Emergency Call */}
        <a
          href="tel:+919999999999" // Replace with actual doctor phone if provided
          className="flex items-center justify-center w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/20 hover:scale-110 active:scale-90 transition-all duration-300 hover-cursor-grow"
          aria-label="Call clinic emergency line"
        >
          <Phone className="w-6 h-6 fill-white stroke-none" />
        </a>
      </div>
    </>
  )
}
