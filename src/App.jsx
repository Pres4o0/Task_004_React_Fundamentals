import Greeting from './components/task-4-1'
import Counter from './components/task-4-2'
import TodoApp from './components/task-4-3'
import UserCard from './components/task-4-4'
import WeatherApp from './components/task-4-5'

function App() {
  return (
    <div>
      <section>
        <Greeting name="Bob"/>
        <Greeting name="Shelly"/>
        <Greeting name="Michael"/>
      </section>

      <hr />

      <section>
        <Counter />
      </section>

      <hr />

      <section>
        <TodoApp />
      </section>
      
      <hr />

      <section>
        <UserCard />
      </section>

      <hr />

      <section>
        <WeatherApp />
      </section>
    </div>
  )
}

export default App
