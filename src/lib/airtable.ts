type AirtableRecord = {
  id: string
  fields: Record<string, unknown>
}

type AirtableListResponse = {
  records: AirtableRecord[]
  offset?: string
}

type AirtableMutationResponse = {
  records: AirtableRecord[]
}

type AirtableErrorResponse = {
  error?: {
    type?: string
    message?: string
  }
}

type AirtableConfig = {
  apiKey: string
  baseId: string
  tableName: string
}

type CreateWaitlistRecordInput = {
  email: string
  source?: string
  userAgent?: string
}

export class AirtableConfigError extends Error {
  constructor() {
    super("Airtable is not configured yet.")
    this.name = "AirtableConfigError"
  }
}

function getAirtableConfig(): AirtableConfig | null {
  const apiKey = process.env.AIRTABLE_API_KEY ?? process.env.AIRTABLE_PAT
  const baseId = process.env.AIRTABLE_BASE_ID
  const tableName = process.env.AIRTABLE_TABLE_NAME ?? "Waitlist"

  if (!apiKey || !baseId) {
    return null
  }

  return { apiKey, baseId, tableName }
}

function getRequiredAirtableConfig() {
  const config = getAirtableConfig()

  if (!config) {
    throw new AirtableConfigError()
  }

  return config
}

function getTableUrl(config: AirtableConfig) {
  const encodedTableName = encodeURIComponent(config.tableName)

  return `https://api.airtable.com/v0/${config.baseId}/${encodedTableName}`
}

async function airtableRequest<T>(
  config: AirtableConfig,
  path = "",
  init?: RequestInit
): Promise<T> {
  const response = await fetch(`${getTableUrl(config)}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  })

  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as
      | AirtableErrorResponse
      | Record<string, never>
    const message =
      "error" in payload && payload.error?.message
        ? payload.error.message
        : "Airtable request failed."

    throw new Error(message)
  }

  return response.json() as Promise<T>
}

function escapeFormulaString(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')
}

export async function findWaitlistRecordByEmail(email: string) {
  const config = getRequiredAirtableConfig()
  const params = new URLSearchParams()
  const formula = `LOWER({email}) = "${escapeFormulaString(email)}"`

  params.set("filterByFormula", formula)
  params.set("maxRecords", "1")

  const data = await airtableRequest<AirtableListResponse>(
    config,
    `?${params.toString()}`
  )

  return data.records[0] ?? null
}

export async function createWaitlistRecord({
  email,
  source = "Website",
  userAgent = "Unknown",
}: CreateWaitlistRecordInput) {
  const config = getRequiredAirtableConfig()
  const baseFields = {
    email,
    source,
    user_agent: userAgent,
  }
  const fieldsWithTimestamp = {
    ...baseFields,
    created_at: new Date().toISOString(),
  }

  try {
    return await airtableRequest<AirtableMutationResponse>(config, "", {
      body: JSON.stringify({
        records: [{ fields: fieldsWithTimestamp }],
        typecast: true,
      }),
      method: "POST",
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : ""

    if (!message.toLowerCase().includes("created_at")) {
      throw error
    }

    return airtableRequest<AirtableMutationResponse>(config, "", {
      body: JSON.stringify({
        records: [{ fields: baseFields }],
        typecast: true,
      }),
      method: "POST",
    })
  }
}

export async function getAirtableWaitlistCount() {
  const config = getAirtableConfig()

  if (!config) {
    return 0
  }

  let offset: string | undefined
  let count = 0

  do {
    const params = new URLSearchParams({ pageSize: "100" })

    if (offset) {
      params.set("offset", offset)
    }

    const data = await airtableRequest<AirtableListResponse>(
      config,
      `?${params.toString()}`
    )

    count += data.records.length
    offset = data.offset
  } while (offset)

  return count
}

export async function getDisplayWaitlistCount() {
  try {
    return getAirtableWaitlistCount()
  } catch {
    return 0
  }
}
