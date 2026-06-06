import type { Message } from './types'

// ============================================================
// Raise3D 云打印平台 — 消息通知 Mock 数据
// 边界情况：所有消息类型、超长正文、特殊字符、全未读/全已读
// ============================================================

export const mockMessages: Message[] = [
  {
    // 打印完成通知
    id: 'msg_001',
    type: 'print_done',
    title: '打印任务完成',
    body: '您的文件 robot_arm_joint.3mf 已在「测试台 E2」打印完成，用时 2小时12分钟，耗材用量 34g。',
    isRead: false,
    relatedPrinterId: 'p_002',
    relatedJobId: 'job_002',
    createdAt: '2025-04-13T10:12:30.000Z',
  },
  {
    // 打印错误
    id: 'msg_002',
    type: 'print_error',
    title: '打印任务异常中断',
    body: '「备用机-故障」在打印 enclosure_panel.obj 时发生错误：喷头温度超出安全阈值（280°C），任务已自动中止，请检查设备状态。',
    isRead: false,
    relatedPrinterId: 'p_005',
    relatedJobId: 'job_004',
    createdAt: '2025-04-13T21:14:00.000Z',
  },
  {
    // 打印机离线警告
    id: 'msg_003',
    type: 'printer_offline',
    title: '打印机已离线',
    body: '「生产车间A-3」已断开连接，请检查网络或设备电源。',
    isRead: true,
    relatedPrinterId: 'p_003',
    createdAt: '2025-04-13T18:00:00.000Z',
  },
  {
    // 系统通知：固件升级
    id: 'msg_004',
    type: 'system',
    title: '固件更新可用',
    body: '您的设备「研发一号机 (Pro3 Plus)」有新固件 v2.2.0 可用，建议尽快升级以获取最新功能和安全修复。',
    isRead: true,
    relatedPrinterId: 'p_001',
    createdAt: '2025-04-12T09:00:00.000Z',
  },
  {
    // 打印完成，带英文内容
    id: 'msg_005',
    type: 'print_done',
    title: 'Print Job Completed',
    body: 'File "test_cube_20mm.stl" has been successfully printed on [测试台 E2]. Duration: 14min 30sec. Material used: 4g.',
    isRead: false,
    relatedPrinterId: 'p_002',
    relatedJobId: 'job_009',
    createdAt: '2025-04-14T05:16:30.000Z',
  },
  {
    // 边界：超长正文
    id: 'msg_006',
    type: 'system',
    title: '服务条款更新通知',
    body: '尊敬的 Raise3D 云平台用户，我们已于2025年4月14日更新了《用户服务协议》和《隐私政策》。本次更新涉及以下内容：一、数据存储与处理规则的完善；二、第三方服务接入条款的调整；三、账号安全与实名认证相关要求的明确；四、用户生成内容的知识产权归属说明。请您在继续使用本服务前仔细阅读更新后的协议内容。如有疑问，请联系官方客服 support@raise3d.com。',
    isRead: false,
    createdAt: '2025-04-14T08:00:00.000Z',
  },
  {
    // 打印机离线，无关联 jobId
    id: 'msg_007',
    type: 'printer_offline',
    title: '「老旧设备（待升级）」已离线',
    body: '设备已超过 72 小时未在线，请确认设备是否正常运行。',
    isRead: true,
    relatedPrinterId: 'p_009',
    createdAt: '2025-04-11T12:00:00.000Z',
  },
  {
    // 边界：正文含特殊字符和 Emoji
    id: 'msg_008',
    type: 'print_done',
    title: '打印完成 🎉',
    body: '「carbon_fiber_chassis.3mf」打印完成！✅ 耗时 8h，耗材 210g。层高 0.1mm & 填充率 80%。<感谢使用 Raise3D 云平台>',
    isRead: false,
    relatedPrinterId: 'p_006',
    relatedJobId: 'job_005',
    createdAt: '2025-04-14T06:00:00.000Z',
  },
  {
    // 系统通知：账号安全
    id: 'msg_009',
    type: 'system',
    title: '账号登录提醒',
    body: '您的账号于 2025-04-14 07:32 在新设备（iPhone 16 Pro / iOS 18.3）上登录，若非本人操作，请立即修改密码。',
    isRead: false,
    createdAt: '2025-04-14T07:32:00.000Z',
  },
  {
    // 打印错误，耗材耗尽
    id: 'msg_010',
    type: 'print_error',
    title: '打印中断：耗材不足',
    body: '「N4 Max Demo」在打印 turbine_blade.3mf 进行至 7% 时检测到耗材即将耗尽，请及时补充料丝后继续。',
    isRead: false,
    relatedPrinterId: 'p_008',
    relatedJobId: 'job_007',
    createdAt: '2025-04-14T02:05:00.000Z',
  },
  {
    // 边界：标题含特殊字符
    id: 'msg_011',
    type: 'system',
    title: '【重要】平台维护通知 & 服务中断预告',
    body: '系统将于 2025-04-15 02:00–04:00（UTC+8）进行例行维护，期间云端打印任务调度服务暂停，本地打印不受影响。',
    isRead: true,
    createdAt: '2025-04-13T16:00:00.000Z',
  },
  {
    // 最早的一条已读消息
    id: 'msg_012',
    type: 'print_done',
    title: '打印完成',
    body: 'drone_frame_v3.stl 已完成首次打印测试，请检查成品质量。',
    isRead: true,
    relatedPrinterId: 'p_001',
    relatedJobId: 'job_001',
    createdAt: '2025-03-10T15:30:00.000Z',
  },
]

/** 未读消息数量 */
export const unreadCount = mockMessages.filter(m => !m.isRead).length
