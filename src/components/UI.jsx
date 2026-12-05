import styled, { keyframes } from 'styled-components'

export const Page = styled.main`
  width: min(1240px, calc(100% - 40px)); margin: 28px auto 60px;
  @media(max-width:600px){ width: min(100% - 24px, 1240px); margin-top:18px; }
`
export const GradientButton = styled.button`
  border:0; border-radius:11px; color:white; font-weight:700; padding:12px 19px;
  background:linear-gradient(105deg,#e60078,#ff9d00); box-shadow:0 7px 18px #e6007826;
  transition:.2s; &:hover{transform:translateY(-2px);filter:saturate(1.1)}
  &:disabled{opacity:.55;cursor:not-allowed;transform:none}
`
export const OutlineButton = styled.button`
  border:1px solid #e5dce9; background:white; color:#4b087a; border-radius:10px;
  padding:10px 15px; font-weight:650; &:hover{border-color:#e60078}
`
export const Panel = styled.section`
  background:white; border:1px solid #eee6f1; border-radius:16px; box-shadow:0 8px 24px #30004f08;
`
export const SectionTitle = styled.h2`
  font-size:clamp(21px,3vw,29px); margin:0 0 20px; letter-spacing:-.8px;
`
export const Input = styled.input`
  width:100%; border:1px solid #e5dce9; border-radius:9px; padding:12px 13px;
  outline:none; background:#fff; &:focus{border-color:#d00078;box-shadow:0 0 0 3px #e6007815}
`
const spin = keyframes`to{transform:rotate(360deg)}`
export const Spinner = styled.div`
  width:34px;height:34px;border-radius:50%;border:3px solid #f2d5e8;border-top-color:#d00078;
  animation:${spin} .8s linear infinite;margin:0 auto 12px;
`
export const Muted = styled.p`color:#777184;line-height:1.6;`
