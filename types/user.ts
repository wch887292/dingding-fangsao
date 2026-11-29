export type UserRole = 'user' | 'admin' | 'operator' | 'finance'

export interface User {
  id: string
  name: string
  role: UserRole
  phone?: string
}

export const roleLabel: Record<UserRole, string> = {
  user: '普通用户',
  admin: '管理员',
  operator: '运营',
  finance: '财务'
}

/** 后台可见角色：除普通用户外均为员工。前后端共用这一判定，避免权限口径不一致 */
export function isStaffRole(role: UserRole | null | undefined): boolean {
  return role === 'admin' || role === 'operator' || role === 'finance'
}
