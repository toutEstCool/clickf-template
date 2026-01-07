import { useNavigate } from 'react-router-dom'

import { getRouteWebApp } from '@/shared/constants/router'

/**
 * MainPage - главная страница приложения
 * Отображается на маршруте '/'
 */
export const MainPage = () => {
  const navigate = useNavigate()

  const handleExploreMenu = () => {
    navigate(getRouteWebApp())
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 via-white to-rose-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
          {/* Icon/Logo Area */}
          <div className="mb-8 relative">
            <div className="w-32 h-32 bg-linear-to-br from-orange-500 to-rose-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-orange-500/30 transform hover:scale-105 transition-transform duration-300">
              <span className="text-6xl">🍔</span>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
              <span className="text-xs">✓</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-linear-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
            ClickFood
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-2 font-medium">
            Вкусная еда с доставкой
          </p>

          <p className="text-base md:text-lg text-gray-500 mb-12 max-w-md">
            Закажите любимые блюда из лучших ресторанов вашего города прямо сейчас
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <button
              onClick={handleExploreMenu}
              className="flex-1 bg-linear-to-r from-orange-500 to-rose-500 text-white font-semibold py-4 px-8 rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transform hover:scale-105 transition-all duration-200 active:scale-95"
            >
              Смотреть меню
            </button>

            <button
              onClick={handleExploreMenu}
              className="flex-1 bg-white text-gray-700 font-semibold py-4 px-8 rounded-2xl border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 transform hover:scale-105 transition-all duration-200 active:scale-95"
            >
              Рестораны
            </button>
          </div>

          {/* Features */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-3">⚡️</div>
              <h3 className="font-bold text-gray-800 mb-2">Быстрая доставка</h3>
              <p className="text-sm text-gray-600">Доставим горячим за 30-40 минут</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="font-bold text-gray-800 mb-2">Лучшие рестораны</h3>
              <p className="text-sm text-gray-600">Только проверенные заведения</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-3">💳</div>
              <h3 className="font-bold text-gray-800 mb-2">Удобная оплата</h3>
              <p className="text-sm text-gray-600">Оплата онлайн или при получении</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
