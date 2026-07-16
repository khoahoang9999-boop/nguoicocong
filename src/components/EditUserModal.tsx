import React, { useState } from 'react';
import { X, Save, Upload } from 'lucide-react';
import { NguoiCoCong } from '../types';

interface EditUserModalProps {
  person: NguoiCoCong;
  onClose: () => void;
  onSave: (updatedPerson: NguoiCoCong) => void;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({ person, onClose, onSave }) => {
  const [formData, setFormData] = useState<NguoiCoCong>({ ...person });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({ ...prev, hinhAnh: event.target?.result as string }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl overflow-hidden animate-scale-up">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <h2 className="font-bold text-slate-800">Sửa thông tin hồ sơ</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="flex justify-center">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-slate-200">
              <img src={formData.hinhAnh || '/default-avatar.png'} alt="Avatar" className="w-full h-full object-cover" />
              <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 cursor-pointer transition-opacity">
                <Upload className="text-white w-6 h-6" />
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
                <label className="text-xs font-bold text-slate-500">Họ và tên</label>
                <input name="hoTen" value={formData.hoTen} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" />
            </div>
            <div>
                <label className="text-xs font-bold text-slate-500">Năm sinh</label>
                <input name="namSinh" value={formData.namSinh} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" />
            </div>
            <div>
                <label className="text-xs font-bold text-slate-500">Tình trạng</label>
                <select name="tinhTrang" value={formData.tinhTrang} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800">
                    <option value="Còn sống">Còn sống</option>
                    <option value="Đã mất (Đã chết)">Đã mất (Đã chết)</option>
                    <option value="Đang công tác">Đang công tác</option>
                </select>
            </div>
            <div>
                <label className="text-xs font-bold text-slate-500">Diện chính sách</label>
                <input name="dienChinhSach" value={formData.dienChinhSach} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" />
            </div>
            <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-500">Địa chỉ</label>
                <input name="diaChi" value={formData.diaChi} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" />
            </div>
            <div className="md:col-span-1">
                <label className="text-xs font-bold text-slate-500">Vĩ độ</label>
                <input name="lat" type="number" step="any" value={formData.lat} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" />
            </div>
            <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-500">Kinh độ</label>
                <input name="lng" type="number" step="any" value={formData.lng} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" />
            </div>
            <div className="md:col-span-3">
                <label className="text-xs font-bold text-slate-500">Thông tin gia đình</label>
                <textarea name="thongTinGiaDinh" value={formData.thongTinGiaDinh} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" rows={2} />
            </div>
            <div className="md:col-span-3">
                <label className="text-xs font-bold text-slate-500">Tiểu sử và Thành tích</label>
                <textarea name="tieuSuThanhTich" value={formData.tieuSuThanhTich} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" rows={3} />
            </div>
            <div className="md:col-span-3">
                <label className="text-xs font-bold text-slate-500">Ảnh chân dung (URL)</label>
                <input name="hinhAnh" value={formData.hinhAnh} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-red-800" />
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-slate-200 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold text-xs hover:bg-slate-200">Hủy</button>
          <button onClick={() => onSave(formData)} className="px-4 py-2 bg-red-800 text-white rounded-lg font-bold text-xs hover:bg-red-900 flex items-center gap-1"><Save className="w-4 h-4" /> Lưu</button>
        </div>
      </div>
    </div>
  );
};
