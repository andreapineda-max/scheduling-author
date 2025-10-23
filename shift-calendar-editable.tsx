import React, { useState } from 'react';
import { Calendar, GripVertical, X, Edit2, Plus } from 'lucide-react';

const ShiftCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState('November');
  const [editingShift, setEditingShift] = useState(null);
  const [editTime, setEditTime] = useState('');
  const [addingShift, setAddingShift] = useState(null);
  const [newShiftName, setNewShiftName] = useState('');
  const [newShiftTime, setNewShiftTime] = useState('');
  const [newShiftColor, setNewShiftColor] = useState('blue');
  const [shifts, setShifts] = useState({
    November: {
      '1': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov1-ann' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov1-key' }
      ],
      '2': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'nov2-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov2-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov2-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov2-key' }
      ],
      '3': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov3-ann' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov3-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov3-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov3-key' }
      ],
      '4': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'nov4-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov4-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov4-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov4-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov4-ann' }
      ],
      '5': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov5-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov5-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov5-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov5-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov5-ann' }
      ],
      '6': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov6-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov6-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov6-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov6-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov6-ann' }
      ],
      '7': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov7-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov7-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov7-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov7-key' }
      ],
      '8': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov8-ann' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov8-key' }
      ],
      '9': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov9-ann' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov9-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov9-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov9-key' }
      ],
      '10': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov10-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov10-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov10-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov10-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov10-ann' }
      ],
      '11': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov11-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov11-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov11-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov11-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov11-ann' }
      ],
      '12': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov12-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov12-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov12-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov12-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov12-ann' }
      ],
      '13': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov13-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov13-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov13-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov13-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov13-ann' }
      ],
      '14': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov14-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov14-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov14-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov14-key' }
      ],
      '15': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov15-ann' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov15-key' }
      ],
      '16': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov16-ann' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov16-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov16-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov16-key' }
      ],
      '17': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov17-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov17-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov17-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov17-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov17-ann' }
      ],
      '18': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov18-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov18-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov18-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov18-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov18-ann' }
      ],
      '19': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov19-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov19-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov19-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov19-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov19-ann' }
      ],
      '20': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov20-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov20-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov20-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov20-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov20-ann' }
      ],
      '21': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov21-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov21-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov21-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov21-key' }
      ],
      '22': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov22-ann' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov22-key' }
      ],
      '23': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov23-ann' }
      ],
      '24': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'nov24-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov24-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov24-key' }
      ],
      '25': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'nov25-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov25-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov25-key' }
      ],
      '26': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'nov26-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov26-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov26-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'nov26-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov26-ann' }
      ],
      '27': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov27-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov27-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov27-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov27-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'nov27-ann' }
      ],
      '28': [
        { name: 'Bodhi', time: '9am-3:30pm', color: 'blue', id: 'nov28-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'nov28-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'nov28-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov28-key' }
      ],
      '29': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov29-ann' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'nov29-key' }
      ],
      '30': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'nov30-ann' },
        { name: 'Pat', time: '2:30pm-10:30pm', color: 'purple', id: 'nov30-pat' }
      ]
    },
    December: {
      '1': [
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec1-pat' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec1-andi' },
        { name: 'Bodhi', time: '2pm-10:30pm', color: 'blue', id: 'dec1-bodhi' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec1-key' }
      ],
      '2': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec2-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec2-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec2-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'dec2-ann' }
      ],
      '3': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec3-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec3-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec3-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'dec3-ann' }
      ],
      '4': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec4-andi' },
        { name: 'Bodhi', time: '2pm-10:30pm', color: 'blue', id: 'dec4-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec4-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec4-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'dec4-ann' }
      ],
      '5': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec5-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec5-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec5-key' }
      ],
      '6': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'dec6-ann' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec6-key' }
      ],
      '7': [
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec7-pat' }
      ],
      '8': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec8-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec8-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec8-key' }
      ],
      '9': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec9-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec9-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec9-key' }
      ],
      '10': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec10-andi' },
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'dec10-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec10-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec10-key' }
      ],
      '11': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec11-andi' },
        { name: 'Bodhi', time: '2pm-10:30pm', color: 'blue', id: 'dec11-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec11-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec11-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'dec11-ann' }
      ],
      '12': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec12-andi' },
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'dec12-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec12-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec12-key' }
      ],
      '13': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec13-andi' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec13-key' }
      ],
      '14': [
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec14-pat' }
      ],
      '15': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec15-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec15-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec15-key' }
      ],
      '16': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec16-andi' },
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'dec16-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec16-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec16-key' }
      ],
      '17': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec17-andi' },
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'dec17-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec17-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec17-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'dec17-ann' }
      ],
      '18': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec18-andi' },
        { name: 'Bodhi', time: '2pm-10:30pm', color: 'blue', id: 'dec18-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec18-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec18-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'dec18-ann' }
      ],
      '19': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec19-andi' },
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'dec19-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec19-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec19-key' }
      ],
      '20': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'dec20-ann' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec20-key' }
      ],
      '21': [
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec21-pat' }
      ],
      '22': [
        { name: 'TBD', time: '9am-5:30pm', color: 'gray', id: 'dec22-tbd' }
      ],
      '23': [
        { name: 'TBD', time: '9am-5:30pm', color: 'gray', id: 'dec23-tbd' }
      ],
      '24': [
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec24-key' }
      ],
      '25': [
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec25-pat' }
      ],
      '26': [
        { name: 'Ann', time: '9am-5:30pm', color: 'pink', id: 'dec26-ann' }
      ],
      '27': [
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec27-pat' }
      ],
      '28': [
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec28-pat' }
      ],
      '29': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec29-andi' },
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'dec29-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec29-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'dec29-key' }
      ],
      '30': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec30-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec30-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec30-key' }
      ],
      '31': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'dec31-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'dec31-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'dec31-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'dec31-key' },
        { name: 'Ann', time: '2:30pm-10:30pm', color: 'pink', id: 'dec31-ann' }
      ]
    },
    January: {
      '1': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan1-andi' }
      ],
      '2': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan2-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan2-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan2-key' }
      ],
      '3': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan3-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan3-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan3-key' }
      ],
      '4': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'jan4-bodhi' }
      ],
      '5': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan5-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan5-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan5-key' }
      ],
      '6': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan6-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan6-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan6-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan6-key' }
      ],
      '7': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan7-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan7-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan7-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan7-key' }
      ],
      '8': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan8-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan8-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan8-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan8-key' }
      ],
      '9': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan9-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan9-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan9-key' }
      ],
      '10': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan10-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan10-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan10-key' }
      ],
      '11': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'jan11-bodhi' }
      ],
      '12': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan12-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan12-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan12-key' }
      ],
      '13': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan13-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan13-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan13-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan13-key' }
      ],
      '14': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan14-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan14-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan14-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan14-key' }
      ],
      '15': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan15-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan15-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan15-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan15-key' }
      ],
      '16': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan16-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan16-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan16-key' }
      ],
      '17': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan17-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan17-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan17-key' }
      ],
      '18': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'jan18-bodhi' }
      ],
      '19': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan19-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan19-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan19-key' }
      ],
      '20': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan20-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan20-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan20-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan20-key' }
      ],
      '21': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan21-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan21-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan21-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan21-key' }
      ],
      '22': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan22-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan22-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan22-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan22-key' }
      ],
      '23': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan23-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan23-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan23-key' }
      ],
      '24': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan24-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan24-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan24-key' }
      ],
      '25': [
        { name: 'Bodhi', time: '7am-3:30pm', color: 'blue', id: 'jan25-bodhi' }
      ],
      '26': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan26-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan26-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan26-key' }
      ],
      '27': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan27-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan27-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan27-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan27-key' }
      ],
      '28': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan28-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan28-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan28-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan28-key' }
      ],
      '29': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan29-bodhi' },
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan29-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan29-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan29-key' }
      ],
      '30': [
        { name: 'Andi', time: '9am-5:30pm', color: 'green', id: 'jan30-andi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan30-pat' },
        { name: 'Key', time: '2:30pm-10:30pm', color: 'yellow', id: 'jan30-key' }
      ],
      '31': [
        { name: 'Bodhi', time: '9am-5:30pm', color: 'blue', id: 'jan31-bodhi' },
        { name: 'Pat', time: '9am-5:30pm', color: 'purple', id: 'jan31-pat' },
        { name: 'Key', time: '9am-5:30pm', color: 'yellow', id: 'jan31-key' }
      ]
    }
  });

  const [draggedShift, setDraggedShift] = useState(null);

  const getColorClass = (color) => {
    const colors = {
      blue: 'bg-blue-100 border-blue-300',
      green: 'bg-green-100 border-green-300',
      purple: 'bg-purple-100 border-purple-300',
      yellow: 'bg-yellow-100 border-yellow-300',
      pink: 'bg-pink-100 border-pink-300',
      gray: 'bg-gray-100 border-gray-300'
    };
    return colors[color] || colors.gray;
  };

  const handleDragStart = (e, shift, day) => {
    setDraggedShift({ shift, day });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetDay) => {
    e.preventDefault();
    if (!draggedShift) return;

    const { shift, day: sourceDay } = draggedShift;
    
    setShifts(prev => {
      const newShifts = { ...prev };
      const month = newShifts[currentMonth];
      
      // Remove from source day
      month[sourceDay] = month[sourceDay].filter(s => s.id !== shift.id);
      
      // Add to target day
      if (!month[targetDay]) {
        month[targetDay] = [];
      }
      month[targetDay] = [...month[targetDay], shift];
      
      return newShifts;
    });
    
    setDraggedShift(null);
  };

  const handleDeleteShift = (day, shiftId) => {
    setShifts(prev => {
      const newShifts = { ...prev };
      const month = newShifts[currentMonth];
      month[day] = month[day].filter(s => s.id !== shiftId);
      return newShifts;
    });
  };

  const handleEditShift = (day, shift) => {
    setEditingShift({ day, shiftId: shift.id });
    setEditTime(shift.time);
  };

  const handleSaveEdit = (day, shiftId) => {
    setShifts(prev => {
      const newShifts = { ...prev };
      const month = newShifts[currentMonth];
      const shiftIndex = month[day].findIndex(s => s.id === shiftId);
      if (shiftIndex !== -1) {
        month[day][shiftIndex].time = editTime;
      }
      return newShifts;
    });
    setEditingShift(null);
    setEditTime('');
  };

  const handleCancelEdit = () => {
    setEditingShift(null);
    setEditTime('');
  };

  const teamMembers = [
    { name: 'Bodhi', color: 'blue' },
    { name: 'Andi', color: 'green' },
    { name: 'Pat', color: 'purple' },
    { name: 'Key', color: 'yellow' },
    { name: 'Ann', color: 'pink' },
    { name: 'TBD', color: 'gray' }
  ];

  const commonSchedules = [
    '7am-3:30pm',
    '9am-3:30pm',
    '9am-5:30pm',
    '2pm-10:30pm',
    '2:30pm-10:30pm'
  ];

  const handleAddShift = (day) => {
    setAddingShift(day);
    setNewShiftName('Bodhi');
    setNewShiftTime('9am-5:30pm');
    setNewShiftColor('blue');
  };

  const handleNameChange = (name) => {
    setNewShiftName(name);
    const member = teamMembers.find(m => m.name === name);
    if (member) {
      setNewShiftColor(member.color);
    }
  };

  const handleSaveNewShift = (day) => {
    if (!newShiftName || !newShiftTime) return;

    const newShift = {
      name: newShiftName,
      time: newShiftTime,
      color: newShiftColor,
      id: `${currentMonth.toLowerCase()}-${day}-${Date.now()}`
    };

    setShifts(prev => {
      const newShifts = { ...prev };
      const month = newShifts[currentMonth];
      if (!month[day]) {
        month[day] = [];
      }
      month[day] = [...month[day], newShift];
      return newShifts;
    });

    setAddingShift(null);
    setNewShiftName('Bodhi');
    setNewShiftTime('9am-5:30pm');
    setNewShiftColor('blue');
  };

  const handleCancelAdd = () => {
    setAddingShift(null);
    setNewShiftName('Bodhi');
    setNewShiftTime('9am-5:30pm');
    setNewShiftColor('blue');
  };

  const renderCalendar = () => {
    const daysInMonth = currentMonth === 'November' ? 30 : currentMonth === 'December' ? 31 : 31;
    const startDay = currentMonth === 'November' ? 6 : currentMonth === 'December' ? 1 : 3;
    
    const days = [];
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="border p-2 bg-gray-50"></div>);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const dayShifts = shifts[currentMonth][day.toString()] || [];
      days.push(
        <div 
          key={day} 
          className="border p-2 min-h-32 bg-white relative group"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, day.toString())}
        >
          <div className="flex justify-between items-center mb-2">
            <div className="font-semibold">{day}</div>
            <button
              onClick={() => handleAddShift(day.toString())}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-100 rounded"
              title="Add shift"
            >
              <Plus size={14} className="text-blue-600" />
            </button>
          </div>
          <div className="space-y-1">
            {addingShift === day.toString() && (
              <div className="bg-gray-50 border-2 border-blue-400 rounded px-2 py-2 text-xs mb-2">
                <div className="mb-2">
                  <label className="block text-xs font-semibold mb-1">Name:</label>
                  <select
                    value={newShiftName}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full px-2 py-1 text-xs border rounded"
                  >
                    {teamMembers.map(member => (
                      <option key={member.name} value={member.name}>{member.name}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-2">
                  <label className="block text-xs font-semibold mb-1">Time:</label>
                  <select
                    value={newShiftTime}
                    onChange={(e) => setNewShiftTime(e.target.value)}
                    className="w-full px-2 py-1 text-xs border rounded"
                  >
                    {commonSchedules.map(schedule => (
                      <option key={schedule} value={schedule}>{schedule}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleSaveNewShift(day.toString())}
                    className="flex-1 bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600"
                  >
                    Add
                  </button>
                  <button
                    onClick={handleCancelAdd}
                    className="flex-1 bg-gray-400 text-white px-2 py-1 rounded text-xs hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            {dayShifts.map((shift) => (
              <div key={shift.id}>
                {editingShift?.day === day.toString() && editingShift?.shiftId === shift.id ? (
                  <div className={`${getColorClass(shift.color)} border rounded px-2 py-1 text-xs`}>
                    <div className="font-semibold mb-1">{shift.name}</div>
                    <select
                      value={editTime}
                      onChange={(e) => setEditTime(e.target.value)}
                      className="w-full px-2 py-1 text-xs border rounded mb-1"
                    >
                      {commonSchedules.map(schedule => (
                        <option key={schedule} value={schedule}>{schedule}</option>
                      ))}
                    </select>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleSaveEdit(day.toString(), shift.id)}
                        className="flex-1 bg-green-500 text-white px-2 py-0.5 rounded text-xs hover:bg-green-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex-1 bg-gray-400 text-white px-2 py-0.5 rounded text-xs hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    draggable
                    onDragStart={(e) => handleDragStart(e, shift, day.toString())}
                    className={`${getColorClass(shift.color)} border rounded px-2 py-1 text-xs cursor-move hover:opacity-80 group`}
                  >
                    <div className="flex items-center gap-1">
                      <GripVertical size={12} className="text-gray-400 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{shift.name}</div>
                        <div className="text-xs opacity-75">{shift.time}</div>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditShift(day.toString(), shift);
                          }}
                          className="p-1 hover:bg-white rounded"
                          title="Edit time"
                        >
                          <Edit2 size={12} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteShift(day.toString(), shift.id);
                          }}
                          className="p-1 hover:bg-red-100 rounded"
                          title="Delete shift"
                        >
                          <X size={12} className="text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }
    
    return days;
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="text-blue-600" />
            <h1 className="text-2xl font-bold">{currentMonth} 2025 - Shift Calendar</h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentMonth('November')}
              className={`px-4 py-2 rounded ${currentMonth === 'November' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              November
            </button>
            <button
              onClick={() => setCurrentMonth('December')}
              className={`px-4 py-2 rounded ${currentMonth === 'December' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              December
            </button>
            <button
              onClick={() => setCurrentMonth('January')}
              className={`px-4 py-2 rounded ${currentMonth === 'January' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              January
            </button>
          </div>
        </div>

        <div className="flex gap-4 mb-4 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded"></div>
            <span>Bodhi</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
            <span>Andi</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-100 border border-purple-300 rounded"></div>
            <span>Pat</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded"></div>
            <span>Key</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-pink-100 border border-pink-300 rounded"></div>
            <span>Ann</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-0 border">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="border p-2 font-semibold text-center bg-gray-100">
              {day}
            </div>
          ))}
          {renderCalendar()}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold mb-2">How to use:</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li><strong>Add shift:</strong> Hover over any day and click the + icon to add a new shift</li>
            <li><strong>Move shift:</strong> Drag and drop shifts between days to reschedule</li>
            <li><strong>Edit time:</strong> Hover over a shift and click the pencil icon to change shift times</li>
            <li><strong>Delete shift:</strong> Hover over a shift and click the X icon to remove it</li>
            <li><strong>Switch months:</strong> Click month buttons to view November, December, or January</li>
            <li>All changes are made in real-time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ShiftCalendar;