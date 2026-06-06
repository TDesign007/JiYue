import type { User } from './types'

// ============================================================
// Raise3D 云打印平台 — 用户 Mock 数据
// 边界情况：超长昵称、空头像、空手机号、无团队、特殊字符
// ============================================================

export const mockUsers: User[] = [
  {
    // 正常用户，已绑定微信，有团队
    id: 'u_001',
    nickname: '张工',
    avatar: 'https://picsum.photos/seed/u001/100/100',
    phone: '13800138001',
    email: 'zhang@raise3d.com',
    teamId: 'team_001',
    teamName: '深圳研发团队',
    bindWechat: true,
    createdAt: '2024-03-15T08:00:00.000Z',
  },
  {
    // 未加入团队的独立用户
    id: 'u_002',
    nickname: 'MakerLab_David',
    avatar: 'https://picsum.photos/seed/u002/100/100',
    phone: '13912345678',
    email: 'david@makerlab.io',
    teamId: null,
    teamName: null,
    bindWechat: false,
    createdAt: '2024-06-01T10:30:00.000Z',
  },
  {
    // 边界：超长昵称（30+字符）
    id: 'u_003',
    nickname: '深圳复志科技有限公司研发部高级工程师李明远',
    avatar: 'https://picsum.photos/seed/u003/100/100',
    phone: '13700000003',
    email: 'li.mingyuan@raise3d.cn',
    teamId: 'team_002',
    teamName: '上海制造事业部',
    bindWechat: true,
    createdAt: '2023-11-20T09:15:00.000Z',
  },
  {
    // 边界：空头像（未上传）
    id: 'u_004',
    nickname: '新用户_4891',
    avatar: '',
    phone: '13600000004',
    email: 'newuser4891@gmail.com',
    teamId: null,
    teamName: null,
    bindWechat: false,
    createdAt: '2025-01-10T14:22:00.000Z',
  },
  {
    // 边界：空手机号（纯邮箱注册）
    id: 'u_005',
    nickname: 'Prototype_Studio',
    avatar: 'https://picsum.photos/seed/u005/100/100',
    phone: '',
    email: 'studio@prototype.design',
    teamId: 'team_003',
    teamName: 'Design Studio',
    bindWechat: true,
    createdAt: '2024-08-05T16:45:00.000Z',
  },
  {
    // 边界：昵称含特殊字符和 Emoji
    id: 'u_006',
    nickname: '3D打印·爱好者🖨️',
    avatar: 'https://picsum.photos/seed/u006/100/100',
    phone: '13500000006',
    email: 'hobby3d@163.com',
    teamId: null,
    teamName: null,
    bindWechat: true,
    createdAt: '2024-09-18T11:00:00.000Z',
  },
  {
    // 海外用户，英文昵称
    id: 'u_007',
    nickname: 'James_Wu',
    avatar: 'https://picsum.photos/seed/u007/100/100',
    phone: '+16505551234',
    email: 'james.wu@raise3d.us',
    teamId: 'team_004',
    teamName: 'North America Sales',
    bindWechat: false,
    createdAt: '2024-02-28T20:00:00.000Z',
  },
  {
    // 边界：昵称含 HTML 特殊字符（防 XSS 测试）
    id: 'u_008',
    nickname: '<script>User</script> & "Admin"',
    avatar: 'https://picsum.photos/seed/u008/100/100',
    phone: '13400000008',
    email: 'test.xss@raise3d.com',
    teamId: 'team_001',
    teamName: '深圳研发团队',
    bindWechat: false,
    createdAt: '2024-12-01T07:30:00.000Z',
  },
  {
    // 管理员账号
    id: 'u_009',
    nickname: 'Admin_SuperUser',
    avatar: 'https://picsum.photos/seed/u009/100/100',
    phone: '13300000009',
    email: 'admin@raise3d.com',
    teamId: 'team_001',
    teamName: '深圳研发团队',
    bindWechat: true,
    createdAt: '2022-05-01T00:00:00.000Z',
  },
  {
    // 边界：email 格式为国际域名
    id: 'u_010',
    nickname: '田中一郎',
    avatar: 'https://picsum.photos/seed/u010/100/100',
    phone: '+81-90-0000-1234',
    email: 'ichiro.tanaka@raise3d.jp',
    teamId: 'team_005',
    teamName: 'Japan Partner',
    bindWechat: false,
    createdAt: '2024-07-14T03:00:00.000Z',
  },
  {
    // 边界：昵称仅一个字
    id: 'u_011',
    nickname: '王',
    avatar: '',
    phone: '13200000011',
    email: 'w@qq.com',
    teamId: null,
    teamName: null,
    bindWechat: false,
    createdAt: '2025-02-20T13:00:00.000Z',
  },
]

/** 当前登录用户（用于「我的」页面） */
export const mockCurrentUser: User = mockUsers[0]
