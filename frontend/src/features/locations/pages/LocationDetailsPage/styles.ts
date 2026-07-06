import { Button, Card, Tag } from 'antd'
import styled from 'styled-components'
import type { LocationStatus } from '../../types/location'

interface LocationStatusTagProps {
  $status: LocationStatus
}

export const Container = styled.section`
  width: 100%;
  max-width: 1440px;
`

export const HeaderContainer = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`

export const TitleGroup = styled.div`
  display: grid;
  gap: 8px;
`

export const BackButton = styled(Button)`
  &.ant-btn {
    width: fit-content;
    padding: 0;
    color: #005f9e;
    font-weight: 600;
  }
`

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`

export const Title = styled.h1`
  margin: 0;
  color: #002a64;
  font-size: 32px;
  line-height: 40px;
`

export const Code = styled.span`
  color: #6b7280;
  font-size: 14px;
  font-weight: 600;
`

export const LocationStatusTag = styled(Tag)<LocationStatusTagProps>`
  &.ant-tag {
    margin: 0;
    color: ${({ $status }) => ($status === 'ACTIVE' ? '#007c8c' : '#6b7280')};
    background: ${({ $status }) => ($status === 'ACTIVE' ? '#e6fffb' : '#f3f4f6')};
    border-color: ${({ $status }) => ($status === 'ACTIVE' ? '#b5f5ec' : '#dde6ee')};
    border-radius: 999px;
    font-weight: 600;
  }
`

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(360px, 0.85fr);
  align-items: stretch;
  gap: 24px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`

export const MainColumn = styled.div`
  display: grid;
  gap: 24px;
`

export const SideColumn = styled.aside`
  display: flex;
  flex-direction: column;
  align-self: stretch;
`

export const InfoCard = styled(Card)`
  border-color: #d9e2ec;
  border-radius: 8px;
`

export const CardTitle = styled.h2`
  margin: 0 0 18px;
  color: #141b2b;
  font-size: 18px;
  line-height: 24px;
`

export const DescriptionList = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 24px;
  margin: 0;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`

export const Detail = styled.div`
  display: grid;
  gap: 4px;
`

export const Term = styled.dt`
  color: #6b7280;
  font-size: 13px;
`

export const Value = styled.dd`
  margin: 0;
  color: #141b2b;
  font-size: 15px;
  font-weight: 600;
`

export const NotesText = styled.p`
  margin: 0;
  color: #374151;
  font-size: 14px;
  line-height: 22px;
`

export const Timeline = styled.div`
  display: grid;
  gap: 16px;
`

export const Event = styled.article`
  border-left: 2px solid #007c8c;
  padding-left: 14px;
`

export const DateText = styled.span`
  color: #6b7280;
  font-size: 12px;
`

export const EventTitle = styled.h3`
  margin: 4px 0;
  color: #141b2b;
  font-size: 14px;
`

export const Description = styled.p`
  margin: 0;
  color: #4b5563;
  font-size: 13px;
  line-height: 20px;
`

export const StarterBox = styled.div`
  padding: 24px;
  color: #6b7280;
  background: #ffffff;
  border: 1px dashed #b7c6d8;
  border-radius: 8px;
  font-size: 14px;
  line-height: 22px;
`
