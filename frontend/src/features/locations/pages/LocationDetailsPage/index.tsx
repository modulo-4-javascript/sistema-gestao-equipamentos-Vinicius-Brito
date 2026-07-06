import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined'
import ComputerOutlined from '@mui/icons-material/ComputerOutlined'
import { Alert, Spin } from 'antd'
import type { TableProps } from 'antd'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppLayout } from '../../../../app/layout/AppLayout'
import { DataTable } from '../../../../shared/components/DataTable'
import {
  ResourceCell,
  ResourceCode,
  ResourceIcon,
  ResourceName,
} from '../../../../shared/components/DataTable/styles'
import {
  SummaryCards,
  type SummaryCardItem,
} from '../../../../shared/components/SummaryCards'
import {
  formatEquipmentDate,
  getEquipmentStatusLabel,
  getEquipmentTypeLabel,
  type EquipmentStatus,
} from '../../../equipment/types/equipment'
import { useLocationDetails } from '../../hooks/useLocationDetails'
import { useLocationEquipment } from '../../hooks/useLocationEquipment'
import { useLocationHistory } from '../../hooks/useLocationHistory'
import {
  formatLocationDate,
  getLocationStatusLabel,
  getLocationTypeLabel,
  type LocationDetails,
  type LocationEquipment,
} from '../../types/location'
import {
  BackButton,
  CardTitle,
  Code,
  Container,
  ContentGrid,
  DateText,
  Description,
  DescriptionList,
  Detail,
  Event,
  EventTitle,
  HeaderContainer,
  InfoCard,
  LocationStatusTag,
  MainColumn,
  NotesText,
  SideColumn,
  StarterBox,
  Term,
  Timeline,
  Title,
  TitleGroup,
  TitleRow,
  Value,
} from './styles'

const equipmentPageSize = 5
const historyPageSize = 8

function buildEquipmentSummaryCards(location: LocationDetails): SummaryCardItem[] {
  return [
    {
      id: 'total',
      title: 'Equipamentos',
      value: location.equipmentSummary.total,
      icon: 'equipment',
      lineColor: 'linear-gradient(90deg, #002A64, #007C8C)',
      iconBackground: '#E1E8FD',
    },
    {
      id: 'available',
      title: 'Disponíveis',
      value: location.equipmentSummary.available,
      icon: 'available',
      lineColor: '#25B8A7',
      iconBackground: '#E6FFFB',
    },
    {
      id: 'maintenance',
      title: 'Em manutenção',
      value: location.equipmentSummary.inMaintenance,
      icon: 'maintenance',
      lineColor: '#007C8C',
      iconBackground: '#E6F4FF',
    },
    {
      id: 'inactive',
      title: 'Inativos',
      value: location.equipmentSummary.inactive,
      icon: 'inactive',
      lineColor: '#6B7280',
      iconBackground: '#F3F4F6',
    },
  ]
}

function getEquipmentColumns(): TableProps<LocationEquipment>['columns'] {
  return [
    {
      title: 'Equipamento',
      dataIndex: 'name',
      key: 'name',
      render: (_, equipment) => (
        <ResourceCell>
          <ResourceIcon>
            <ComputerOutlined fontSize="small" />
          </ResourceIcon>
          <span>
            <ResourceName>{equipment.name}</ResourceName>
            <ResourceCode>{equipment.code}</ResourceCode>
          </span>
        </ResourceCell>
      ),
    },
    {
      title: 'Tipo',
      dataIndex: 'type',
      key: 'type',
      render: (type: LocationEquipment['type']) => getEquipmentTypeLabel(type),
    },
    {
      title: 'Modelo',
      dataIndex: 'model',
      key: 'model',
      render: (model?: string) => model ?? 'Não informado',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: EquipmentStatus) => getEquipmentStatusLabel(status),
    },
    {
      title: 'Atualizado',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (updatedAt: string) => formatEquipmentDate(updatedAt),
    },
  ]
}

export function LocationDetailsPage() {
  const navigate = useNavigate()
  const { locationId } = useParams()
  const [equipmentPage, setEquipmentPage] = useState(1)

  const locationQuery = useLocationDetails(locationId)
  const equipmentQuery = useLocationEquipment(locationId, {
    page: equipmentPage,
    pageSize: equipmentPageSize,
  })
  const historyQuery = useLocationHistory(locationId, {
    page: 1,
    pageSize: historyPageSize,
  })

  const location = locationQuery.data
  const equipment = equipmentQuery.data?.data ?? []
  const equipmentMeta = equipmentQuery.data?.meta
  const history = historyQuery.data?.data ?? []
  const isLoading =
    locationQuery.isLoading || equipmentQuery.isLoading || historyQuery.isLoading
  const loadError =
    (!locationId ? 'ID do local não encontrado na rota.' : '') ||
    locationQuery.errorMessage ||
    equipmentQuery.errorMessage ||
    historyQuery.errorMessage

  if (isLoading) {
    return (
      <AppLayout currentPage="Localizações">
        <Container>
          <StarterBox>
            <Spin /> Carregando local...
          </StarterBox>
        </Container>
      </AppLayout>
    )
  }

  if (loadError || !location) {
    return (
      <AppLayout currentPage="Localizações">
        <Container>
          <Alert
            showIcon
            message="Local não encontrado"
            description={loadError || 'Não foi possível exibir este local.'}
            type="error"
          />
        </Container>
      </AppLayout>
    )
  }

  const summaryCards = buildEquipmentSummaryCards(location)

  return (
    <AppLayout currentPage="Localizações">
      <Container>
        <HeaderContainer>
          <TitleGroup>
            <BackButton
              icon={<ArrowBackOutlined fontSize="small" />}
              type="text"
              onClick={() => navigate('/locations')}
            >
              Voltar para locais
            </BackButton>

            <TitleRow>
              <Title>{location.name}</Title>
              <LocationStatusTag $status={location.status}>
                {getLocationStatusLabel(location.status)}
              </LocationStatusTag>
            </TitleRow>

            <Code>{location.code}</Code>
          </TitleGroup>
        </HeaderContainer>

        <SummaryCards
          ariaLabel="Resumo dos equipamentos deste local"
          summaries={summaryCards}
        />

        <ContentGrid>
          <MainColumn>
            <InfoCard styles={{ body: { padding: 24 } }}>
              <CardTitle>Informações gerais</CardTitle>

              <DescriptionList>
                <Detail>
                  <Term>Tipo</Term>
                  <Value>{getLocationTypeLabel(location.type)}</Value>
                </Detail>

                <Detail>
                  <Term>Prédio</Term>
                  <Value>{location.building ?? 'Não informado'}</Value>
                </Detail>

                <Detail>
                  <Term>Andar</Term>
                  <Value>{location.floor ?? 'Não informado'}</Value>
                </Detail>

                <Detail>
                  <Term>Sala</Term>
                  <Value>{location.room ?? 'Não informado'}</Value>
                </Detail>

                <Detail>
                  <Term>Data de cadastro</Term>
                  <Value>{formatLocationDate(location.createdAt)}</Value>
                </Detail>

                <Detail>
                  <Term>Última atualização</Term>
                  <Value>{formatLocationDate(location.updatedAt)}</Value>
                </Detail>
              </DescriptionList>
            </InfoCard>

            <InfoCard styles={{ body: { padding: 24 } }}>
              <CardTitle>Descrição</CardTitle>
              <NotesText>{location.description || 'Nenhuma descrição cadastrada.'}</NotesText>
            </InfoCard>

            <DataTable
              columns={getEquipmentColumns()}
              dataSource={equipment}
              emptyText="Nenhum equipamento vinculado."
              loading={equipmentQuery.isLoading}
              pagination={{
                current: equipmentPage,
                pageSize: equipmentPageSize,
                total: equipmentMeta?.total ?? 0,
                showTotal: (total) => `${total} equipamentos vinculados`,
                onChange: (nextPage) => setEquipmentPage(nextPage),
              }}
              rowKey="id"
            />
          </MainColumn>

          <SideColumn>
            <InfoCard styles={{ body: { padding: 24 } }}>
              <CardTitle>Histórico de movimentações</CardTitle>

              <Timeline>
                {history.length === 0 ? (
                  <Description>Nenhuma movimentação registrada.</Description>
                ) : (
                  history.map((event) => (
                    <Event key={event.id}>
                      <DateText>{formatEquipmentDate(event.createdAt)}</DateText>
                      <EventTitle>{event.title}</EventTitle>
                      <Description>{event.description}</Description>
                    </Event>
                  ))
                )}
              </Timeline>
            </InfoCard>
          </SideColumn>
        </ContentGrid>
      </Container>
    </AppLayout>
  )
}
