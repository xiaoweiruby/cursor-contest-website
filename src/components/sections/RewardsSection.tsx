import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Medal, Award, Star, Gift, Crown, Lightbulb, Settings, PenTool } from 'lucide-react'

interface RewardsSectionProps {
  className?: string
}

/**
 * 奖励展示区域组件
 * 包含通行证视觉元素和奖励详情
 */
const RewardsSection: React.FC<RewardsSectionProps> = ({ className }) => {
  const rewards = [
    {
      rank: '一等奖',
      icon: Crown,
      prize: '20,000元',
      winners: '1名',
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'bg-gradient-to-br from-yellow-400/20 to-orange-500/20',
      borderColor: 'border-yellow-400/50',
      iconColor: 'text-yellow-400',
      description: '最具创新性和影响力的作品',
      benefits: [
        '现金奖励 20,000元',
        'Cursor Pro 一年订阅',
        '专属荣誉证书',
        '社区专家认证',
        '优先内测资格'
      ]
    },
    {
      rank: '二等奖',
      icon: Trophy,
      prize: '10,000元',
      winners: '2名',
      color: 'from-gray-300 to-gray-500',
      bgColor: 'bg-gradient-to-br from-gray-300/20 to-gray-500/20',
      borderColor: 'border-gray-400/50',
      iconColor: 'text-gray-300',
      description: '技术深度和实用性并重的优秀作品',
      benefits: [
        '现金奖励 10,000元',
        'Cursor Pro 半年订阅',
        '荣誉证书',
        '社区达人认证',
        '技术分享机会'
      ]
    },
    {
      rank: '三等奖',
      icon: Medal,
      prize: '5,000元',
      winners: '3名',
      color: 'from-amber-600 to-orange-700',
      bgColor: 'bg-gradient-to-br from-amber-600/20 to-orange-700/20',
      borderColor: 'border-amber-600/50',
      iconColor: 'text-amber-600',
      description: '具有良好创意和执行力的作品',
      benefits: [
        '现金奖励 5,000元',
        'Cursor Pro 三个月订阅',
        '荣誉证书',
        '社区贡献者认证',
        '作品推广支持'
      ]
    },
    {
      rank: '优秀奖',
      icon: Star,
      prize: '1,000元',
      winners: '10名',
      color: 'from-blue-400 to-purple-500',
      bgColor: 'bg-gradient-to-br from-blue-400/20 to-purple-500/20',
      borderColor: 'border-blue-400/50',
      iconColor: 'text-blue-400',
      description: '表现突出的优质作品',
      benefits: [
        '现金奖励 1,000元',
        'Cursor Pro 一个月订阅',
        '电子证书',
        '社区认证徽章',
        '作品展示机会'
      ]
    }
  ]

  const specialRewards = [
    {
      title: '最佳新人奖',
      icon: Gift,
      description: '首次参与社区活动的优秀新人',
      prize: '2,000元 + Cursor Pro 订阅'
    },
    {
      title: '最受欢迎奖',
      icon: Award,
      description: '获得最多社区点赞和评论的作品',
      prize: '3,000元 + 社区推广资源'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1
      }
    }

  return (
    <section 
      className={`py-20 lg:py-32 relative overflow-hidden ${className}`}
      id="rewards"
    >
      {/* 背景装饰 */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-24"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            丰厚
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              奖励等你来拿
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            总奖金池高达 <span className="text-yellow-400 font-bold">50,000元</span>，
            还有丰富的订阅服务和专属权益等你来赢取。
          </p>
        </motion.div>

        {/* 主要奖项 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16"
        >
          {rewards.map((reward, index) => {
            const Icon = reward.icon
            
            return (
              <motion.div
                key={reward.rank}
                variants={cardVariants}
                className="group relative"
              >
                {/* 通行证样式卡片 */}
                <div className={`pass-card ${reward.bgColor} backdrop-blur-sm border ${reward.borderColor} rounded-2xl p-6 h-full transition-all duration-300 group-hover:scale-105 group-hover:border-opacity-100`}>
                  {/* 顶部装饰 */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${reward.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-400 uppercase tracking-wider">获奖人数</div>
                      <div className="text-sm font-semibold text-white">{reward.winners}</div>
                    </div>
                  </div>
                  
                  {/* 奖项信息 */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2">{reward.rank}</h3>
                    <div className={`text-2xl font-bold bg-gradient-to-r ${reward.color} bg-clip-text text-transparent`}>
                      {reward.prize}
                    </div>
                    <p className="text-sm text-gray-300 mt-2">{reward.description}</p>
                  </div>
                  
                  {/* 奖励详情 */}
                  <div className="space-y-2">
                    {reward.benefits.map((benefit, idx) => {
                      // 根据奖项等级设置对应的颜色点
                      let dotColor = 'bg-gray-400' // 默认颜色
                      if (reward.rank === '一等奖') {
                        dotColor = 'bg-yellow-400'
                      } else if (reward.rank === '二等奖') {
                        dotColor = 'bg-gray-300'
                      } else if (reward.rank === '三等奖') {
                        dotColor = 'bg-amber-600'
                      } else if (reward.rank === '优秀奖') {
                        dotColor = 'bg-blue-400'
                      }
                      
                      return (
                        <div key={idx} className="flex items-center text-xs text-gray-300">
                          <div className={`w-1.5 h-1.5 rounded-full ${dotColor} mr-2 flex-shrink-0`} />
                          {benefit}
                        </div>
                      )
                    })}
                  </div>
                  
                  {/* 底部装饰 */}
                  <div className="absolute bottom-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                    <Icon className={`w-8 h-8 ${reward.iconColor}`} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* 特别奖项 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">特别奖项</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {specialRewards.map((reward, index) => {
              const Icon = reward.icon
              
              return (
                <motion.div
                  key={reward.title}
                  initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-purple-400 to-pink-500">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-white mb-2">{reward.title}</h4>
                      <p className="text-gray-300 text-sm mb-3">{reward.description}</p>
                      <div className="text-purple-400 font-semibold">{reward.prize}</div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* 底部说明 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="max-w-4xl mx-auto">
            {/* 评选标准标题 */}
            <h4 className="text-2xl font-bold text-white mb-6 text-center">评选标准</h4>
            
            {/* 三个独立的标准方块 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 创新性 */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <div className="flex items-center justify-center mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-400/20 border border-blue-400/30">
                    <Lightbulb className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
                <div className="text-blue-400 font-semibold mb-2 text-lg">创新性 (40%)</div>
                <div className="text-gray-300 text-sm">独特的观点和创新的解决方案</div>
              </div>
              
              {/* 实用性 */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <div className="flex items-center justify-center mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-green-400/20 border border-green-400/30">
                    <Settings className="w-6 h-6 text-green-400" />
                  </div>
                </div>
                <div className="text-green-400 font-semibold mb-2 text-lg">实用性 (35%)</div>
                <div className="text-gray-300 text-sm">实际应用价值和可操作性</div>
              </div>
              
              {/* 表达力 */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <div className="flex items-center justify-center mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-yellow-400/20 border border-yellow-400/30">
                    <PenTool className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
                <div className="text-yellow-400 font-semibold mb-2 text-lg">表达力 (25%)</div>
                <div className="text-gray-300 text-sm">文章质量和表达清晰度</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default RewardsSection