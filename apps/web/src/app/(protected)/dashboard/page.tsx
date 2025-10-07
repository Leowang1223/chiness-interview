'use client'

import Link from 'next/link'
import DashboardLayout from '@/components/dashboard/DashboardLayout'

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="dashboard-content">
        {/* 歡迎區域 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">歡迎來到 AI 模擬面試平台</h1>
          <p className="text-gray-600 text-lg">開始您的面試練習之旅，提升您的面試技巧！</p>
        </div>

        {/* 極簡統計（置頂） */}
        <div className="mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="text-sm text-gray-500 mb-1">已完成面試</div>
              <div className="text-3xl font-semibold text-gray-900">0</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="text-sm text-gray-500 mb-1">平均分數</div>
              <div className="text-3xl font-semibold text-gray-900">0</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="text-sm text-gray-500 mb-1">學習時數</div>
              <div className="text-3xl font-semibold text-gray-900">0</div>
            </div>
          </div>
        </div>

        {/* 面試種類（極簡列表） */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">選擇面試種類</h3>
          <div className="border border-gray-200 rounded-lg divide-y bg-white">
            <Link href="/prepare?type=self_intro" className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </div>
                <div>
                  <div className="text-gray-900">自我介紹</div>
                  <div className="text-sm text-gray-500">單題自我介紹練習（先前往準備頁）</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <Link href="/prepare?type=chinesetest" className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div>
                  <div className="text-gray-900">中文學習課程</div>
                  <div className="text-sm text-gray-500">中文對話學習與練習（10個課程）</div>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}