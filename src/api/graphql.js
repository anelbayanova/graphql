import store from '../store.js'

const GRAPHQL_URL = 'https://01.tomorrow-school.ai/api/graphql-engine/v1/graphql'

async function query(gql, variables = {}) {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${store.token}`
    },
    body: JSON.stringify({ query: gql, variables })
  })

  const { data, errors } = await response.json()

  if (errors) {
    throw new Error(errors[0].message)
  }

  return data
}

// --- normal query ---
export async function getUser() {
  return query(`{
    user {
      firstName
      lastName
      login
      campus
      createdAt
    }
  }`)
}

// --- arguments query ---
export async function getObject(id) {
  return query(`
    query GetObject($id: Int!) {
      object(where: { id: { _eq: $id }}) {
        name
        type
      }
    }
  `, { id })
}

// --- nested query ---
export async function getUserXP() {
  return query(`{
    transaction(where: { type: { _eq: "xp" } }, order_by: { createdAt: asc }) {
      amount
      createdAt
      path
      object {
        name
        type
      }
    }
  }`)
}

export async function getAudits() {
  return query(`{
    transaction(where: { type: { _in: ["up", "down"] } }) {
      type
      path
      amount
      createdAt
    }
  }`)
}

export async function getResults() {
  return query(`{
    result(where: { isLast: { _eq: true } }) {
      grade
      createdAt
      path
      object {
        name
        type
      }
    }
  }`)
}