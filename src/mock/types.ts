// ============================================================
// Raise3D 云打印平台 — 全局类型定义
// ============================================================

/** 用户 */
export interface User {
  id: string
  nickname: string
  avatar: string          // 头像 URL，空字符串代表未设置
  phone: string           // 手机号，可能为空字符串
  email: string
  teamId: string | null   // null = 未加入团队
  teamName: string | null
  bindWechat: boolean
  createdAt: string       // ISO 8601
}

/** 打印机状态 */
export type PrinterStatus = 'online' | 'offline' | 'printing' | 'paused' | 'error'

/** 打印机 */
export interface Printer {
  id: string
  sn: string                    // 序列号，用于绑定
  name: string                  // 用户自定义名称
  model: string                 // 设备型号，如 "Pro3 Plus"
  status: PrinterStatus
  nozzleTemp: number            // 当前喷头温度 (°C)
  nozzleTempTarget: number      // 目标喷头温度 (°C)，0 = 未设定
  bedTemp: number               // 当前热床温度 (°C)
  bedTempTarget: number         // 目标热床温度 (°C)，0 = 未设定
  cameraEnabled: boolean
  cameraSnapshotUrl: string | null
  currentJobId: string | null
  firmwareVersion: string
  bindAt: string                // ISO 8601，绑定时间
}

/** 打印任务状态 */
export type JobStatus =
  | 'queued'
  | 'slicing'
  | 'printing'
  | 'paused'
  | 'completed'
  | 'failed'
  | 'cancelled'

/** 打印任务 */
export interface PrintJob {
  id: string
  fileId: string
  fileName: string
  fileThumbnail: string | null  // null = 无预览图
  printerId: string
  printerName: string
  status: JobStatus
  progress: number              // 0–100
  estimatedSeconds: number      // 预计总用时（秒）
  elapsedSeconds: number        // 已用时（秒）
  materialGrams: number         // 耗材用量（克）
  layerHeight: number           // 层高（mm），如 0.2
  infillDensity: number         // 填充率（%），如 20
  createdAt: string
  startedAt: string | null
  completedAt: string | null
  errorMessage: string | null   // 失败时的错误信息
}

/** 文件类型 */
export type FileType = 'stl' | 'obj' | '3mf' | 'folder'

/** 文件 / 文件夹 */
export interface FileItem {
  id: string
  name: string
  type: FileType
  size: number | null           // 文件夹为 null，单位 bytes
  thumbnail: string | null      // 文件夹或无预览图为 null
  parentFolderId: string | null // null = 根目录
  isFavorite: boolean
  uploadedAt: string
  childCount?: number           // 仅文件夹有效
}

/** 消息类型 */
export type MessageType =
  | 'print_done'
  | 'print_error'
  | 'printer_offline'
  | 'system'

/** 消息通知 */
export interface Message {
  id: string
  type: MessageType
  title: string
  body: string
  isRead: boolean
  relatedPrinterId?: string
  relatedJobId?: string
  createdAt: string
}

/** 团队成员角色 */
export type TeamRole = 'owner' | 'admin' | 'member'

/** 团队成员 */
export interface TeamMember {
  id: string
  userId: string
  nickname: string
  avatar: string
  role: TeamRole
  phone: string
  joinedAt: string
}
