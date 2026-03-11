from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, PageBreak
from reportlab.lib.units import inch
from datetime import datetime
import io

def generate_receipt_pdf(booking_data):
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, topMargin=0.5*inch, bottomMargin=0.5*inch)
    elements = []
    styles = getSampleStyleSheet()
    
    # Header
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#0ea5e9'),
        spaceAfter=6,
        alignment=1
    )
    elements.append(Paragraph("✈️ TravelAI Booking Receipt", title_style))
    elements.append(Spacer(1, 0.2*inch))
    
    # Booking Reference
    ref_style = ParagraphStyle('Ref', parent=styles['Normal'], fontSize=12, textColor=colors.HexColor('#666666'))
    elements.append(Paragraph(f"<b>Booking Reference:</b> {booking_data.get('booking_ref', 'N/A')}", ref_style))
    elements.append(Paragraph(f"<b>Date:</b> {datetime.now().strftime('%d %b %Y, %H:%M')}", ref_style))
    elements.append(Spacer(1, 0.2*inch))
    
    # Trip Details
    trip_data = [
        ['Trip Details', ''],
        ['Destination', booking_data.get('destination', 'N/A')],
        ['Travel Dates', f"{booking_data.get('startDate', 'N/A')} to {booking_data.get('endDate', 'N/A')}"],
        ['Travelers', str(booking_data.get('travelers', 1))],
    ]
    
    trip_table = Table(trip_data, colWidths=[2*inch, 4*inch])
    trip_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (1, 0), colors.HexColor('#0ea5e9')),
        ('TEXTCOLOR', (0, 0), (1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (1, 0), 12),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('GRID', (0, 0), (-1, -1), 1, colors.grey),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f0f0f0')])
    ]))
    elements.append(trip_table)
    elements.append(Spacer(1, 0.2*inch))
    
    # Flight Details
    if booking_data.get('flight'):
        flight = booking_data['flight']
        flight_data = [
            ['Flight Details', ''],
            ['Airline', flight.get('airline', 'N/A')],
            ['Flight Number', flight.get('flight_number', 'N/A')],
            ['Price', f"₹{flight.get('price', 0):,}"],
        ]
        
        flight_table = Table(flight_data, colWidths=[2*inch, 4*inch])
        flight_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (1, 0), colors.HexColor('#3b82f6')),
            ('TEXTCOLOR', (0, 0), (1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (1, 0), 'Helvetica-Bold'),
            ('GRID', (0, 0), (-1, -1), 1, colors.grey),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f0f0f0')])
        ]))
        elements.append(flight_table)
        elements.append(Spacer(1, 0.2*inch))
    
    # Hotel Details
    if booking_data.get('hotel'):
        hotel = booking_data['hotel']
        hotel_data = [
            ['Hotel Details', ''],
            ['Hotel Name', hotel.get('name', 'N/A')],
            ['Address', hotel.get('address', 'N/A')],
            ['Nights', str(booking_data.get('days', 1))],
            ['Price per Night', f"₹{hotel.get('price', 0):,}"],
            ['Total', f"₹{hotel.get('price', 0) * booking_data.get('days', 1):,}"],
        ]
        
        hotel_table = Table(hotel_data, colWidths=[2*inch, 4*inch])
        hotel_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (1, 0), colors.HexColor('#a855f7')),
            ('TEXTCOLOR', (0, 0), (1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (1, 0), 'Helvetica-Bold'),
            ('GRID', (0, 0), (-1, -1), 1, colors.grey),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#f0f0f0')])
        ]))
        elements.append(hotel_table)
        elements.append(Spacer(1, 0.2*inch))
    
    # Cost Summary
    total_cost = booking_data.get('total_cost', 0)
    summary_data = [
        ['Cost Summary', ''],
        ['Flight Cost', f"₹{booking_data.get('flight', {}).get('price', 0):,}"],
        ['Hotel Cost', f"₹{booking_data.get('hotel', {}).get('price', 0) * booking_data.get('days', 1):,}"],
        ['Insurance', f"₹{booking_data.get('insurance', {}).get('price', 0):,}"],
        ['Add-ons', f"₹{booking_data.get('addons_cost', 0):,}"],
        ['Total Amount', f"₹{total_cost:,}"],
    ]
    
    summary_table = Table(summary_data, colWidths=[2*inch, 4*inch])
    summary_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (1, 0), colors.HexColor('#10b981')),
        ('TEXTCOLOR', (0, 0), (1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (1, 0), 'Helvetica-Bold'),
        ('FONTNAME', (0, 4), (1, 4), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 4), (1, 4), 14),
        ('BACKGROUND', (0, 4), (1, 4), colors.HexColor('#d1fae5')),
        ('GRID', (0, 0), (-1, -1), 1, colors.grey),
        ('ROWBACKGROUNDS', (0, 1), (-1, 3), [colors.white, colors.HexColor('#f0f0f0')])
    ]))
    elements.append(summary_table)
    elements.append(Spacer(1, 0.3*inch))
    
    # Footer
    footer_style = ParagraphStyle('Footer', parent=styles['Normal'], fontSize=9, textColor=colors.grey, alignment=1)
    elements.append(Paragraph("Thank you for booking with TravelAI! Have a great trip!", footer_style))
    elements.append(Paragraph("For support, contact: support@travelai.com | Phone: +91-XXXX-XXXX-XXXX", footer_style))
    
    doc.build(elements)
    buffer.seek(0)
    return buffer
