import type { PrintJob } from './types'

// ============================================================
// Raise3D 云打印平台 — 打印任务 Mock 数据
// 边界情况：所有状态、0% 和 100% 进度、超长文件名、失败信息
// ============================================================

export const mockPrintJobs: PrintJob[] = [
  {
    // 打印中，进度 42%
    id: 'job_001',
    fileId: 'file_001',
    fileName: 'drone_frame_v3.stl',
    fileThumbnail: 'https://picsum.photos/seed/job001/200/200',
    printerId: 'p_001',
    printerName: '研发一号机',
    status: 'printing',
    progress: 42,
    estimatedSeconds: 14400,    // 4小时
    elapsedSeconds: 6048,
    materialGrams: 87,
    layerHeight: 0.2,
    infillDensity: 20,
    createdAt: '2025-04-14T06:00:00.000Z',
    startedAt: '2025-04-14T06:30:00.000Z',
    completedAt: null,
    errorMessage: null,
  },
  {
    // 已完成
    id: 'job_002',
    fileId: 'file_003',
    fileName: 'robot_arm_joint.3mf',
    fileThumbnail: 'https://picsum.photos/seed/job002/200/200',
    printerId: 'p_002',
    printerName: '测试台 E2',
    status: 'completed',
    progress: 100,
    estimatedSeconds: 7200,
    elapsedSeconds: 7350,       // 边界：实际用时略超预估
    materialGrams: 34,
    layerHeight: 0.15,
    infillDensity: 40,
    createdAt: '2025-04-13T08:00:00.000Z',
    startedAt: '2025-04-13T08:10:00.000Z',
    completedAt: '2025-04-13T10:12:30.000Z',
    errorMessage: null,
  },
  {
    // 暂停中
    id: 'job_003',
    fileId: 'file_005',
    fileName: 'bracket_v2.stl',
    fileThumbnail: 'https://picsum.photos/seed/job003/200/200',
    printerId: 'p_004',
    printerName: '快速原型机',
    status: 'paused',
    progress: 67,
    estimatedSeconds: 9000,
    elapsedSeconds: 6030,
    materialGrams: 52,
    layerHeight: 0.2,
    infillDensity: 15,
    createdAt: '2025-04-14T04:00:00.000Z',
    startedAt: '2025-04-14T04:05:00.000Z',
    completedAt: null,
    errorMessage: null,
  },
  {
    // 失败，有错误信息
    id: 'job_004',
    fileId: 'file_007',
    fileName: 'enclosure_panel.obj',
    fileThumbnail: 'https://picsum.photos/seed/job004/200/200',
    printerId: 'p_005',
    printerName: '备用机-故障',
    status: 'failed',
    progress: 23,
    estimatedSeconds: 18000,
    elapsedSeconds: 4140,
    materialGrams: 0,
    layerHeight: 0.3,
    infillDensity: 10,
    createdAt: '2025-04-13T20:00:00.000Z',
    startedAt: '2025-04-13T20:05:00.000Z',
    completedAt: null,
    errorMessage: 'Nozzle temperature exceeded safety threshold (280°C). Print aborted.',
  },
  {
    // 排队中，进度 0%
    id: 'job_005',
    fileId: 'file_009',
    fileName: 'carbon_fiber_chassis.3mf',
    fileThumbnail: 'https://picsum.photos/seed/job005/200/200',
    printerId: 'p_006',
    printerName: '上海浦东新区工厂三号楼二楼研发实验室碳纤维专用打印机',
    status: 'queued',
    progress: 0,
    estimatedSeconds: 28800,    // 边界：8小时超长任务
    elapsedSeconds: 0,
    materialGrams: 210,
    layerHeight: 0.1,           // 边界：最小层高
    infillDensity: 80,          // 边界：高填充率
    createdAt: '2025-04-14T07:00:00.000Z',
    startedAt: null,
    completedAt: null,
    errorMessage: null,
  },
  {
    // 切片中
    id: 'job_006',
    fileId: 'file_002',
    fileName: 'phone_stand_minimalist_design_v5_final_FINAL.stl', // 边界：超长文件名
    fileThumbnail: null,         // 边界：无预览图
    printerId: 'p_007',
    printerName: 'Lab-V4+',
    status: 'slicing',
    progress: 0,
    estimatedSeconds: 0,         // 边界：切片中尚无预估
    elapsedSeconds: 0,
    materialGrams: 0,
    layerHeight: 0.25,
    infillDensity: 20,
    createdAt: '2025-04-14T07:55:00.000Z',
    startedAt: null,
    completedAt: null,
    errorMessage: null,
  },
  {
    // 打印中，进度 7%（刚开始）
    id: 'job_007',
    fileId: 'file_010',
    fileName: 'turbine_blade.3mf',
    fileThumbnail: 'https://picsum.photos/seed/job007/200/200',
    printerId: 'p_007',
    printerName: 'Lab-V4+',
    status: 'printing',
    progress: 7,
    estimatedSeconds: 32400,
    elapsedSeconds: 2268,
    materialGrams: 320,
    layerHeight: 0.05,           // 边界：最精细层高
    infillDensity: 100,          // 边界：实心填充
    createdAt: '2025-04-14T01:00:00.000Z',
    startedAt: '2025-04-14T01:10:00.000Z',
    completedAt: null,
    errorMessage: null,
  },
  {
    // 已取消，中途取消
    id: 'job_008',
    fileId: 'file_004',
    fileName: 'case_v1.stl',
    fileThumbnail: 'https://picsum.photos/seed/job008/200/200',
    printerId: 'p_003',
    printerName: '生产车间A-3',
    status: 'cancelled',
    progress: 55,
    estimatedSeconds: 10800,
    elapsedSeconds: 5940,
    materialGrams: 0,
    layerHeight: 0.2,
    infillDensity: 20,
    createdAt: '2025-04-12T10:00:00.000Z',
    startedAt: '2025-04-12T10:05:00.000Z',
    completedAt: null,
    errorMessage: null,
  },
  {
    // 已完成，极短任务（测试小件）
    id: 'job_009',
    fileId: 'file_011',
    fileName: 'test_cube_20mm.stl',
    fileThumbnail: 'https://picsum.photos/seed/job009/200/200',
    printerId: 'p_002',
    printerName: '测试台 E2',
    status: 'completed',
    progress: 100,
    estimatedSeconds: 900,       // 边界：15分钟极短任务
    elapsedSeconds: 870,
    materialGrams: 4,            // 边界：极少耗材
    layerHeight: 0.35,           // 边界：最大层高
    infillDensity: 5,            // 边界：最低填充
    createdAt: '2025-04-14T05:00:00.000Z',
    startedAt: '2025-04-14T05:02:00.000Z',
    completedAt: '2025-04-14T05:16:30.000Z',
    errorMessage: null,
  },
  {
    // 失败，错误信息含中文
    id: 'job_010',
    fileId: 'file_006',
    fileName: '外壳零件_修订版_v2.1.3mf',  // 边界：中文文件名含特殊字符
    fileThumbnail: 'https://picsum.photos/seed/job010/200/200',
    printerId: 'p_011',
    printerName: '生产主力机-01',
    status: 'printing',
    progress: 91,
    estimatedSeconds: 21600,
    elapsedSeconds: 19656,
    materialGrams: 145,
    layerHeight: 0.2,
    infillDensity: 25,
    createdAt: '2025-04-13T20:00:00.000Z',
    startedAt: '2025-04-13T20:15:00.000Z',
    completedAt: null,
    errorMessage: null,
  },
  {
    // 边界：耗材用量极大，超长打印时间（工业件）
    id: 'job_011',
    fileId: 'file_012',
    fileName: 'industrial_mold_full_scale.3mf',
    fileThumbnail: null,
    printerId: 'p_011',
    printerName: '生产主力机-01',
    status: 'queued',
    progress: 0,
    estimatedSeconds: 172800,    // 边界：48小时任务
    elapsedSeconds: 0,
    materialGrams: 1850,         // 边界：近2kg耗材
    layerHeight: 0.3,
    infillDensity: 60,
    createdAt: '2025-04-14T08:00:00.000Z',
    startedAt: null,
    completedAt: null,
    errorMessage: null,
  },
]
