import { useState, useEffect } from 'react';
import { TextField, Box } from '@mui/material';

export default function Filter({ onSearch, onDateFilter, showDateFilter = false }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('nearest');

  useEffect(() => {
    if (onSearch) onSearch(searchTerm);
  }, [searchTerm, onSearch]);

  useEffect(() => {
    if (onDateFilter && showDateFilter) onDateFilter(dateFilter);
  }, [dateFilter, onDateFilter, showDateFilter]);

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap', alignItems: 'center' }}>
      <TextField
        label="Поиск по названию"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        size="small"
        sx={{ minWidth: 200 }}
        placeholder="Название театра или спектакля"
      />
      {showDateFilter && (
        <TextField
          select
          label="Дата"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          size="small"
          SelectProps={{ native: true }}
          sx={{ minWidth: 150 }}
        >
          <option value="all">Все</option>
          <option value="nearest">Ближайшие</option>
        </TextField>
      )}
    </Box>
  );
}