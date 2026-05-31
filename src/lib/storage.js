export const storageKeys = {
  user: 'myofppt-user',
  users: 'myofppt-users',
  offers: 'myofppt-offers',
  applications: 'myofppt-applications',
}

const seedOffers = [
  { id: 1001, title: 'Stage Réseaux', city: 'Khénifra', filiere: 'Réseaux', type: 'Présentiel', company: 'Khenifra Connect' },
]

export const initStorage = () => {
  if (!localStorage.getItem(storageKeys.users)) {
    localStorage.setItem(
      storageKeys.users,
      JSON.stringify([
        { email: 'trainee@ofppt.ma', password: '123456', role: 'trainee', name: 'سلمى الإدريسي', filiere: 'Développement Digital', city: 'Rabat' },
        { email: 'company@ofppt.ma', password: '123456', role: 'company', name: 'Atlas Tech' },
        { email: 'admin@ofppt.ma', password: '123456', role: 'admin', name: 'مشرف المنصة' },
      ]),
    )
  }
  if (!localStorage.getItem(storageKeys.offers)) {
    localStorage.setItem(storageKeys.offers, JSON.stringify(seedOffers))
  }
  if (!localStorage.getItem(storageKeys.applications)) {
    localStorage.setItem(storageKeys.applications, JSON.stringify([]))
  }
}

export const getUsers = () => JSON.parse(localStorage.getItem(storageKeys.users) || '[]')
export const getCurrentUser = () => JSON.parse(localStorage.getItem(storageKeys.user) || 'null')
export const setCurrentUser = (user) => localStorage.setItem(storageKeys.user, JSON.stringify(user))
export const logout = () => localStorage.removeItem(storageKeys.user)

export const saveUser = (user) => {
  const users = getUsers()
  users.push(user)
  localStorage.setItem(storageKeys.users, JSON.stringify(users))
}

export const authenticate = (email, password, role) =>
  getUsers().find((user) => user.email === email && user.password === password && user.role === role)

export const getCompanyOffers = () => JSON.parse(localStorage.getItem(storageKeys.offers) || '[]')
export const addCompanyOffer = (offer) => {
  const offers = getCompanyOffers()
  offers.unshift({ ...offer, id: Date.now() })
  localStorage.setItem(storageKeys.offers, JSON.stringify(offers))
}

export const getApplications = () => JSON.parse(localStorage.getItem(storageKeys.applications) || '[]')
export const addApplication = (application) => {
  const applications = getApplications()
  applications.unshift(application)
  localStorage.setItem(storageKeys.applications, JSON.stringify(applications))
}