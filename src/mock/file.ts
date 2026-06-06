import type { FileItem } from './types'

// ============================================================
// Raise3D 云打印平台 — 文件库 Mock 数据
// 边界情况：超长文件名、中文名、特殊字符、嵌套文件夹、空缩略图
// ============================================================

export const mockFiles: FileItem[] = [
  {
    // 普通 STL 文件，根目录
    id: 'file_001',
    name: 'drone_frame_v3.stl',
    type: 'stl',
    size: 4823552,               // 约 4.6 MB
    thumbnail: 'https://picsum.photos/seed/file001/200/200',
    parentFolderId: null,
    isFavorite: true,
    uploadedAt: '2025-03-10T09:00:00.000Z',
  },
  {
    // 边界：超长文件名
    id: 'file_002',
    name: 'phone_stand_minimalist_design_v5_final_FINAL_approved_by_team.stl',
    type: 'stl',
    size: 1048576,               // 1 MB
    thumbnail: 'https://picsum.photos/seed/file002/200/200',
    parentFolderId: 'folder_001',
    isFavorite: false,
    uploadedAt: '2025-02-20T14:30:00.000Z',
  },
  {
    // 3MF 格式，有预览
    id: 'file_003',
    name: 'robot_arm_joint.3mf',
    type: '3mf',
    size: 9437184,               // 9 MB
    thumbnail: 'https://picsum.photos/seed/file003/200/200',
    parentFolderId: 'folder_002',
    isFavorite: true,
    uploadedAt: '2025-01-15T10:00:00.000Z',
  },
  {
    // OBJ 格式
    id: 'file_004',
    name: 'case_v1.stl',
    type: 'stl',
    size: 2097152,
    thumbnail: 'https://picsum.photos/seed/file004/200/200',
    parentFolderId: null,
    isFavorite: false,
    uploadedAt: '2025-04-01T08:00:00.000Z',
  },
  {
    // OBJ 格式，无预览图
    id: 'file_005',
    name: 'bracket_v2.stl',
    type: 'stl',
    size: 786432,
    thumbnail: null,             // 边界：无缩略图
    parentFolderId: 'folder_001',
    isFavorite: false,
    uploadedAt: '2025-03-28T11:00:00.000Z',
  },
  {
    // 边界：中文文件名含特殊字符
    id: 'file_006',
    name: '外壳零件_修订版_v2.1.3mf',
    type: '3mf',
    size: 6291456,
    thumbnail: 'https://picsum.photos/seed/file006/200/200',
    parentFolderId: 'folder_002',
    isFavorite: true,
    uploadedAt: '2025-04-05T16:00:00.000Z',
  },
  {
    // 边界：文件名含空格和括号
    id: 'file_007',
    name: 'enclosure panel (final draft).obj',
    type: 'obj',
    size: 3145728,
    thumbnail: 'https://picsum.photos/seed/file007/200/200',
    parentFolderId: null,
    isFavorite: false,
    uploadedAt: '2025-03-15T13:00:00.000Z',
  },
  {
    // 极小文件（测试件）
    id: 'file_008',
    name: 'test_cube.stl',
    type: 'stl',
    size: 1024,                  // 边界：极小文件 1 KB
    thumbnail: 'https://picsum.photos/seed/file008/200/200',
    parentFolderId: 'folder_003',
    isFavorite: false,
    uploadedAt: '2025-04-12T10:00:00.000Z',
  },
  {
    // 极大文件（工业件）
    id: 'file_009',
    name: 'carbon_fiber_chassis.3mf',
    type: '3mf',
    size: 157286400,             // 边界：150 MB 超大文件
    thumbnail: 'https://picsum.photos/seed/file009/200/200',
    parentFolderId: 'folder_002',
    isFavorite: true,
    uploadedAt: '2025-04-10T09:00:00.000Z',
  },
  {
    // 边界：名称含 HTML 特殊字符
    id: 'file_010',
    name: 'turbine_blade<v2>&final.3mf',
    type: '3mf',
    size: 52428800,              // 50 MB
    thumbnail: 'https://picsum.photos/seed/file010/200/200',
    parentFolderId: null,
    isFavorite: false,
    uploadedAt: '2025-04-08T07:00:00.000Z',
  },
  {
    // 已收藏的 STL
    id: 'file_011',
    name: 'test_cube_20mm.stl',
    type: 'stl',
    size: 4096,
    thumbnail: 'https://picsum.photos/seed/file011/200/200',
    parentFolderId: 'folder_003',
    isFavorite: true,
    uploadedAt: '2025-04-14T05:00:00.000Z',
  },
  {
    // 工业级大文件
    id: 'file_012',
    name: 'industrial_mold_full_scale.3mf',
    type: '3mf',
    size: 314572800,             // 边界：300 MB
    thumbnail: null,             // 边界：无预览
    parentFolderId: 'folder_002',
    isFavorite: false,
    uploadedAt: '2025-04-09T20:00:00.000Z',
  },
]

export const mockFolders: FileItem[] = [
  {
    id: 'folder_001',
    name: '手机周边',
    type: 'folder',
    size: null,
    thumbnail: null,
    parentFolderId: null,
    isFavorite: false,
    uploadedAt: '2025-01-01T00:00:00.000Z',
    childCount: 2,
  },
  {
    id: 'folder_002',
    name: '工业零件 & 原型',
    type: 'folder',
    size: null,
    thumbnail: null,
    parentFolderId: null,
    isFavorite: true,
    uploadedAt: '2024-11-15T00:00:00.000Z',
    childCount: 4,
  },
  {
    // 边界：超长文件夹名
    id: 'folder_003',
    name: '研发部2025年第一季度打印测试件归档存储文件夹',
    type: 'folder',
    size: null,
    thumbnail: null,
    parentFolderId: null,
    isFavorite: false,
    uploadedAt: '2025-01-10T00:00:00.000Z',
    childCount: 2,
  },
  {
    // 边界：空文件夹
    id: 'folder_004',
    name: '新建文件夹',
    type: 'folder',
    size: null,
    thumbnail: null,
    parentFolderId: null,
    isFavorite: false,
    uploadedAt: '2025-04-14T08:30:00.000Z',
    childCount: 0,               // 边界：空文件夹
  },
  {
    // 嵌套子文件夹
    id: 'folder_005',
    name: 'Carbon Fiber Parts',
    type: 'folder',
    size: null,
    thumbnail: null,
    parentFolderId: 'folder_002', // 嵌套在 folder_002 内
    isFavorite: false,
    uploadedAt: '2025-03-01T00:00:00.000Z',
    childCount: 1,
  },
]

/** 根目录所有内容（文件夹优先） */
export const mockRootItems: FileItem[] = [
  ...mockFolders.filter(f => f.parentFolderId === null),
  ...mockFiles.filter(f => f.parentFolderId === null),
]
