import type { TeamMember } from './types'

// ============================================================
// Raise3D 云打印平台 — 团队成员 Mock 数据
// 边界情况：所有角色、超长昵称、空头像、特殊字符、海外成员
// ============================================================

export const mockTeamMembers: TeamMember[] = [
  {
    // 团队拥有者
    id: 'tm_001',
    userId: 'u_009',
    nickname: 'Admin_SuperUser',
    avatar: 'https://picsum.photos/seed/tm001/100/100',
    role: 'owner',
    phone: '13300000009',
    joinedAt: '2022-05-01T00:00:00.000Z',
  },
  {
    // 管理员
    id: 'tm_002',
    userId: 'u_001',
    nickname: '张工',
    avatar: 'https://picsum.photos/seed/tm002/100/100',
    role: 'admin',
    phone: '13800138001',
    joinedAt: '2024-03-15T08:00:00.000Z',
  },
  {
    // 普通成员
    id: 'tm_003',
    userId: 'u_003',
    nickname: '深圳复志科技有限公司研发部高级工程师李明远', // 边界：超长昵称
    avatar: 'https://picsum.photos/seed/tm003/100/100',
    role: 'member',
    phone: '13700000003',
    joinedAt: '2023-11-20T09:15:00.000Z',
  },
  {
    // 边界：空头像
    id: 'tm_004',
    userId: 'u_004',
    nickname: '新用户_4891',
    avatar: '',
    role: 'member',
    phone: '13600000004',
    joinedAt: '2025-01-10T14:22:00.000Z',
  },
  {
    // 海外成员
    id: 'tm_005',
    userId: 'u_007',
    nickname: 'James_Wu',
    avatar: 'https://picsum.photos/seed/tm005/100/100',
    role: 'admin',
    phone: '+16505551234',
    joinedAt: '2024-02-28T20:00:00.000Z',
  },
  {
    // 边界：昵称含 Emoji
    id: 'tm_006',
    userId: 'u_006',
    nickname: '3D打印·爱好者🖨️',
    avatar: 'https://picsum.photos/seed/tm006/100/100',
    role: 'member',
    phone: '13500000006',
    joinedAt: '2024-09-18T11:00:00.000Z',
  },
  {
    // 日文名成员
    id: 'tm_007',
    userId: 'u_010',
    nickname: '田中一郎',
    avatar: 'https://picsum.photos/seed/tm007/100/100',
    role: 'member',
    phone: '+81-90-0000-1234',
    joinedAt: '2024-07-14T03:00:00.000Z',
  },
  {
    // 边界：昵称含 HTML 特殊字符（测试转义）
    id: 'tm_008',
    userId: 'u_008',
    nickname: '<script>User</script> & "Admin"',
    avatar: 'https://picsum.photos/seed/tm008/100/100',
    role: 'member',
    phone: '13400000008',
    joinedAt: '2024-12-01T07:30:00.000Z',
  },
  {
    // 仅一个字的昵称
    id: 'tm_009',
    userId: 'u_011',
    nickname: '王',
    avatar: '',
    role: 'member',
    phone: '13200000011',
    joinedAt: '2025-02-20T13:00:00.000Z',
  },
  {
    // 最新加入成员
    id: 'tm_010',
    userId: 'u_012',
    nickname: 'Oliver_Chen',
    avatar: 'https://picsum.photos/seed/tm010/100/100',
    role: 'member',
    phone: '13100000012',
    joinedAt: '2025-04-13T15:00:00.000Z',
  },
  {
    // 边界：昵称含中英混合 + 数字
    id: 'tm_011',
    userId: 'u_013',
    nickname: '工程师No.7_Senior',
    avatar: 'https://picsum.photos/seed/tm011/100/100',
    role: 'admin',
    phone: '13000000013',
    joinedAt: '2023-06-10T10:00:00.000Z',
  },
]
