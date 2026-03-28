function App() {
  return (
    <div className="min-h-screen bg-bjt-neutral">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-bjt-primary">
            Berkah Jaya Teknik
          </h1>
          <p className="text-bjt-gray mt-1">
            Servis Elektronik Terpercaya - Spesialis AC, Kulkas, Mesin Cuci
          </p>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-bjt-dark mb-4">
            Selamat Datang di BJT
          </h2>
          <p className="text-lg text-bjt-gray mb-8">
            Kami siap melayani kebutuhan servis elektronik rumah tangga Anda dengan teknisi berpengalaman dan garansi 30 hari.
          </p>
          
          <div className="space-y-4">
            <button className="btn-primary">
              Hubungi via WhatsApp
            </button>
            <div className="text-sm text-bjt-gray">
              <p>Layanan: AC • Kulkas • Mesin Cuci • Elektronik Lainnya</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App