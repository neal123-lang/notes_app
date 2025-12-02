import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { viewData } from '../services/Data';

const View = () => {

  const { id } = useParams();
  const [note, setNote] = useState(null);

  useEffect(() => {
    (async () => {
      const data = await viewData(id);
      setNote(data);
    })();
  }, [id]);

  if (!note) return <p>Loading...</p>;

  return (
    <div>
      <p>{note.title}</p>
      <p>{note.creator}</p>
      <p>{note.email}</p>
      <p>{note.description}</p>
    </div>
  );
};

export default View;
