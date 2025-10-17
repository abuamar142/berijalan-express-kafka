export interface IFilmQuery {
  search?: string
  show_date?: string
  limit?: number
  page?: number
}

export interface IFilmCreate {
  title: string
  description: string
  show_date: string
  show_time: string
  ticket_price: number
  room_id: number
  poster_url?: string
}

export interface IFilmUpdate extends IFilmCreate {
  id: string
}

export interface IFilmDetailResponse {
  id: number
  poster_url: string
  title: string
  description: string
  show_date: string
  show_time: string
  ticket_price: number
  room: {
    id: number
    name: string
    total_seat: number
  }
  bookings: Array<{
    id: number
    seat_number: string
    user: {
      name: string
      email: string
      profile: string
    }
  }>
}

export interface IFilmSeatResponse {
  booked_seats: string[]
  total_seat: number
}

export interface IBuyFilmRequest {
  film_id: string
  seat_number: string
  user_id: string
}

export interface IReturnFilmRequest {
  film_id: string
  seat_number: string
  user_id: string
}

export interface IUserWatchListQuery {
  search?: string
  show_date?: string
  limit?: number
  page?: number
  user_id: string
}

export interface IUserWatchListResponse {
  id: string
  film: {
    id: string
    title: string
    poster_url: string
    show_date: string
    show_time: string
    ticket_price: number
    room: {
      id: string
      name: string
    }
  }
}

export interface IUserWatchListDetailResponse {
  id: string
  seat_number: string
  created_at: string
  film: {
    id: string
    title: string
    poster_url: string
    show_date: string
    show_time: string
    ticket_price: number
    room: {
      id: string
      name: string
      total_seat: number
    }
  }
}
