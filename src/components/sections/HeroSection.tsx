import React, { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { ChevronDown, Sparkles, Trophy, Users } from 'lucide-react'
import { Button } from '../ui'

interface HeroSectionProps {
  className?: string
}

/**
 * 聚光灯开场区域组件
 * 包含聚光灯效果、主标题、副标题和行动按钮
 */
const HeroSection: React.FC<HeroSectionProps> = ({ className }) => {
  const controls = useAnimation()

  // 启动动画序列
  useEffect(() => {
    const startAnimation = async () => {
      await controls.start({
        opacity: 1,
        scale: 1
      })
    }
    startAnimation()
  }, [controls])

  // 滚动到下一区域
  const scrollToNext = () => {
    const nextSection = document.querySelector('#intro')
    nextSection?.scrollIntoView({ behavior: 'smooth' })
  }

  // 跳转到提交页面
  const handleSubmit = () => {
    window.location.href = '/submit'
  }

  return (
    <section 
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${className}`}
      id="hero"
    >


      {/* 背景装饰 */}
      <div className="absolute inset-0">
        {/* 网格背景 */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        {/* 渐变光晕 */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl" />
      </div>

      {/* 主要内容 */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Cursor Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center justify-center mb-6 mt-12"
        >
          <img 
            src="/cursor logo.png" 
            alt="Cursor Logo" 
            className="w-24 h-24 object-contain filter brightness-90 hover:brightness-100 transition-all duration-300"
          />
        </motion.div>

        {/* 顶部装饰 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center mb-8"
        >
          <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-300">首届征文大赛正式启动</span>
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </div>
        </motion.div>

        {/* 主标题 */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={controls}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="block bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">Cursor 实践征文大赛</span>
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-lg lg:text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          展示你的创意，分享你的故事，与全球开发者一起探索<span className="text-white font-semibold"> AI编程 </span>的无限可能
        </motion.p>

        {/* 统计数据 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12 max-w-2xl mx-auto"
        >
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Trophy className="w-6 h-6 text-yellow-400 mr-2" />
              <span className="text-2xl font-bold text-white">50,000</span>
            </div>
            <p className="text-gray-400 text-sm">总奖金池（元）</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Users className="w-6 h-6 text-blue-400 mr-2" />
              <span className="text-2xl font-bold text-white">1000+</span>
            </div>
            <p className="text-gray-400 text-sm">预期参赛者</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Sparkles className="w-6 h-6 text-green-400 mr-2" />
              <span className="text-2xl font-bold text-white">30</span>
            </div>
            <p className="text-gray-400 text-sm">征文天数</p>
          </div>
        </motion.div>

        {/* 主办方和赞助方信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex items-center justify-center mb-8"
        >
          <div className="text-center flex flex-row justify-center items-center space-x-8">
            <div className="text-gray-400 text-base">
              <span className="font-medium text-white">主办方：</span>
              Cursor 中文社区
            </div>
            <div className="text-gray-400 text-base">
              <span className="font-medium text-white">赞助方：</span>
              阿里云数据库
            </div>
          </div>
        </motion.div>

        {/* 行动按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center justify-center mb-16"
        >
          <Button
            size="lg"
            onClick={handleSubmit}
            className="bg-white text-black hover:bg-gray-100 font-bold px-16 py-6 text-2xl rounded-xl shadow-2xl hover:shadow-white/20 transform hover:scale-105 transition-all duration-300"
          >立即参赛</Button>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection