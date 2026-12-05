import { useEffect } from 'react';
import { CardsList } from '../../components/CardsList/CardsList';
import ErrorBoundary from '../../components/ErrorBoundary/ErrorBoundary';
import Scroll from '../../components/Scroll/Scroll';
import SearchBox from '../../components/SearchBox/SearchBox';
import { fetchRobots } from '../../redux/robotsSlice';
import { useAppDispatch, useAppSelector } from '../../redux/store';
import './App.css';

const App = () => {
  const dispatch = useAppDispatch();
  const { robotsList, isPending, error } = useAppSelector((state) => state.robots);
  const searchQuery = useAppSelector((state) => state.search.searchQuery);

  useEffect(() => {
    dispatch(fetchRobots());
  }, [dispatch]);

  const query = searchQuery.toLowerCase();
  const filteredRobotList = robotsList.filter(
    (robot) =>
      robot.username.toLowerCase().includes(query) || robot.name.toLowerCase().includes(query)
  );

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">RF</span>
          <div>
            <p className="brand-kicker">THE ROBOT DIRECTORY</p>
            <h1 className="brand-title">RoboFriends</h1>
          </div>
        </div>
        <p className="header-note">Good friends. Great circuits.</p>
      </header>

      {isPending ? (
        <section className="state-panel" aria-live="polite">
          <span className="loading-indicator" aria-hidden="true" />
          <h2>Meeting the robots</h2>
          <p>Your friends are getting ready.</p>
        </section>
      ) : error ? (
        <section className="state-panel" role="alert">
          <span className="state-icon" aria-hidden="true">!</span>
          <h2>We couldn’t load your friends</h2>
          <p>Check your connection and give it another try.</p>
          <button className="retry-button" onClick={() => dispatch(fetchRobots())}>
            Try again
          </button>
        </section>
      ) : (
        <section className="directory-panel" aria-label="Robot directory">
          <div className="directory-heading">
            <div>
              <p className="section-kicker">YOUR CREW, AT A GLANCE</p>
              <h2>Find your next friend</h2>
              <p className="section-description">
                Search by name or username to find the right robot.
              </p>
            </div>
            <p className="results-count" aria-live="polite">
              <span>{filteredRobotList.length}</span>
              {filteredRobotList.length === 1 ? ' robot' : ' robots'}
            </p>
          </div>
          <SearchBox />
          <Scroll>
            <ErrorBoundary>
              {filteredRobotList.length > 0 ? (
                <CardsList robotsList={filteredRobotList} />
              ) : (
                <p className="empty-state">No robots match that search. Try another name.</p>
              )}
            </ErrorBoundary>
          </Scroll>
        </section>
      )}
      <footer className="app-footer">A little more connection from the future.</footer>
    </main>
  );
};

export default App;
