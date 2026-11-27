import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center text-center">
        <h2 className="text-4xl font-extrabold text-sky-400 mb-4">
          React & Tailwind CSS へようこそ！
        </h2>
        <p className="text-slate-300 max-w-md mb-8">
          ViteとTypeScript、そしてTailwind CSSを使ったモダンなWebサイト開発の実践プロジェクトです。
        </p>
        <button className="bg-sky-500 hover:bg-sky-400 text-slate-900 font-bold px-6 py-3 rounded-lg shadow-lg transition">
          はじめよう
        </button>
      </main>

      <Footer />
    </div>
  )
}